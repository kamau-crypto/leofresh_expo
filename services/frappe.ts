import { CreatePurchaseInvoices, ReadWarehouseList } from "@/constants";
import { appConfig } from "@/utils/config";
import { LeofreshError } from "@/utils/customError";
import { extractFrappeErrorMessage } from "@/utils/error_handler";
import axios, { AxiosError, AxiosInstance, AxiosResponse } from "axios";
import { router } from "expo-router";
import { getItem } from "expo-secure-store";
import { Alert, Platform } from "react-native";

interface ErrorQueueItem {
	status: number;
	message: string;
	timestamp: number;
}

interface RedirectInfo {
	promise: Promise<void>;
	resolve: () => void;
	isCreating: boolean; // Lock flag
}

export class FrappeInstance {
	private request_token?: string;
	private mainClient: AxiosInstance;
	private buyingClient: AxiosInstance;
	private sellingClient: AxiosInstance;

	// Error queue management - store only unique status codes
	private errorQueue: Map<number, ErrorQueueItem> = new Map();
	private errorProcessTimeout: ReturnType<typeof setTimeout> | null = null;
	private readonly ERROR_BATCH_DELAY_MS = 3000; // Wait 3 seconds to batch errors
	private processingErrors: boolean = false;

	// Track active redirect promises by status code with creation lock
	private redirectPromises: Map<number, RedirectInfo> = new Map();

	// Lock to prevent simultaneous promise creation
	private creationLocks: Set<number> = new Set();

	constructor() {
		// Initialize clients first, then set up token
		this.mainClient = this.createClient(appConfig.FRAPPE_URL);
		this.buyingClient = this.createClient(
			appConfig.BUYING_URL,
			5000,
			"Failed to pull Products to Buy"
		);
		this.sellingClient = this.createClient(
			appConfig.SELLING_URL,
			5000,
			"Failed to pull Products to Sell"
		);

		this.initializeToken();
	}

	/**
	 * Creates an Axios client with interceptors
	 */
	private createClient(
		baseURL: string,
		timeout: number = 10000,
		timeoutErrorMessage?: string
	): AxiosInstance {
		const client = axios.create({
			baseURL,
			timeout,
			timeoutErrorMessage,
			headers: {
				"Content-Type": "application/json",
			},
		});

		// Request interceptor - adds token to all requests
		client.interceptors.request.use(
			(config) => {
				if (this.request_token) {
					config.headers.Authorization = `token ${this.request_token}`;
				}
				return config;
			},
			(error) => Promise.reject(error)
		);

		// Response interceptor - handles errors globally
		client.interceptors.response.use(
			(response) => response,
			async (error: AxiosError) => {
				const status = error.response?.status;

				if (!status) {
					// Network error - handle separately
					this.handleApiError(error);
					return Promise.reject(error);
				}

				// For auth errors, use queue-based handling with lock
				if (status === 401 || status === 403) {
					await this.handleAuthError(
						status,
						"Authentication failed. Please login again."
					);
					return Promise.reject(error);
				}

				// For other errors, handle normally
				this.handleApiError(error);
				return Promise.reject(error);
			}
		);

		return client;
	}

	/**
	 * Handle authentication error with proper locking mechanism
	 */
	private async handleAuthError(
		status: number,
		message: string
	): Promise<void> {
		// Check if there's already a redirect info for this status
		let redirectInfo = this.redirectPromises.get(status);

		if (redirectInfo) {
			// Promise already exists, wait for it
			console.log(
				`⏳ Waiting for existing ${status} redirect (${this.redirectPromises.size} active)`
			);
			await redirectInfo.promise;
			return;
		}

		// Check if another interceptor is currently creating the promise
		if (this.creationLocks.has(status)) {
			// Wait a tiny bit and check again (another interceptor is creating it)
			console.log(`🔒 Lock detected for ${status}, waiting...`);
			await new Promise((resolve) => setTimeout(resolve, 10));

			// Check again after the wait
			redirectInfo = this.redirectPromises.get(status);
			if (redirectInfo) {
				console.log(`⏳ Found ${status} redirect after lock wait`);
				await redirectInfo.promise;
				return;
			}
		}

		// Acquire lock
		this.creationLocks.add(status);

		try {
			// Double-check after acquiring lock (another thread might have created it)
			redirectInfo = this.redirectPromises.get(status);
			if (redirectInfo) {
				console.log(`⏳ Double-check: ${status} redirect already exists`);
				await redirectInfo.promise;
				return;
			}

			// Create the promise - we're the first one
			console.log(`📥 Creating new redirect promise for ${status}`);

			let resolveRedirect!: () => void;
			const redirectPromise = new Promise<void>((resolve) => {
				resolveRedirect = resolve;
			});

			const newRedirectInfo: RedirectInfo = {
				promise: redirectPromise,
				resolve: resolveRedirect,
				isCreating: false,
			};

			// Store it immediately
			this.redirectPromises.set(status, newRedirectInfo);

			// Queue the error for display (only once)
			this.queueAuthError(status, message);

			// Wait for resolution
			await redirectPromise;
		} finally {
			// Release lock
			this.creationLocks.delete(status);
		}
	}

	/**
	 * Queue an authentication error for display (non-async, just queues)
	 */
	private queueAuthError(status: number, message: string): void {
		// Only add error to queue if this status code isn't already queued
		if (!this.errorQueue.has(status)) {
			this.errorQueue.set(status, {
				status,
				message,
				timestamp: Date.now(),
			});
			console.log(
				`📥 Queued error ${status} for display (Unique errors: ${this.errorQueue.size})`
			);

			// Clear existing timeout and set new one
			if (this.errorProcessTimeout) {
				clearTimeout(this.errorProcessTimeout);
			}

			// Process errors after a delay to batch them
			this.errorProcessTimeout = setTimeout(() => {
				this.processErrorQueue();
			}, this.ERROR_BATCH_DELAY_MS);
		}
	}

	/**
	 * Process all queued errors and show ONE alert per unique status code
	 */
	private processErrorQueue(): void {
		if (this.errorQueue.size === 0 || this.processingErrors) {
			return;
		}

		this.processingErrors = true;
		console.log(`🔄 Processing ${this.errorQueue.size} unique error code(s)`);

		// Get all unique errors from the Map
		const errorsToProcess = Array.from(this.errorQueue.values());

		// Clear the queue
		this.errorQueue.clear();

		// Show ONE alert per unique status code
		errorsToProcess.forEach((error) => {
			console.log(`🚨 Showing alert for status ${error.status}`);
			this.showAuthAlert(error.status, error.message);
		});

		this.processingErrors = false;
	}

	/**
	 * Show authentication alert and handle redirect
	 */
	private showAuthAlert(status: number, message: string): void {
		if (Platform.OS === "android") {
			Alert.alert(
				"Authentication Error",
				message,
				[
					{
						text: "Login",
						onPress: () => {
							console.log(`✅ User clicked Login for status ${status}`);
							this.cleanupAuthError(status);
							router.replace("/login");
						},
						isPreferred: true,
					},
				],
				{
					cancelable: false,
					userInterfaceStyle: "unspecified",
				}
			);
		} else {
			// For iOS/web, just redirect immediately
			console.log(`✅ Redirecting to login (iOS/Web) for status ${status}`);
			this.cleanupAuthError(status);
			router.replace("/login");
		}
	}

	/**
	 * Cleanup after handling an auth error
	 */
	private cleanupAuthError(status: number): void {
		const redirectInfo = this.redirectPromises.get(status);
		if (redirectInfo) {
			// Resolve the promise to unblock all waiting requests
			redirectInfo.resolve();
			// Remove from map
			this.redirectPromises.delete(status);
			console.log(`🧹 Cleaned up status ${status}`);
		}
	}

	/**
	 * Platform-specific error handling
	 */
	private handleApiError(error: AxiosError) {
		const status = error.response?.status;
		switch (status) {
			// Auth errors are handled in the interceptor
			case 404:
				this.showPlatformError("Resource not found");
				break;
			case 500:
				this.showPlatformError("Server error occurred");
				break;
			default:
				// Add the platform error selector here...
				if (!error.response) {
					this.showPlatformError("Network error. Check your connection.");
				}
		}
	}

	/**
	 * Platform-specific error display. This is a toast message that can be developed once or more....
	 */
	private showPlatformError(message: string) {
		// Add iOS/web specific error handling here if needed
		// For now, we could throw a custom error or use a cross-platform solution
		LeofreshError.notify({ message });
	}

	/**
	 * Get token from platform-specific storage
	 */
	private getTokenFromStorage(): string | null {
		if (Platform.OS === "web") {
			return localStorage.getItem("auth_token");
		}
		return getItem("auth_token");
	}

	/**
	 * Initialize token from storage
	 */
	private async initializeToken() {
		const token = this.getTokenFromStorage();
		if (!token) {
			// Direct redirect without queuing on initialization
			this.showAuthAlert(
				401,
				"Cannot proceed with the action. Login and try again"
			);
			return;
		}
		this.request_token = token;
	}

	/**
	 * Update token and refresh all clients
	 */
	public setToken(token: string) {
		this.request_token = token;
		// Reset all error tracking when new token is set
		this.errorQueue.clear();
		this.processingErrors = false;

		// Resolve all pending redirects
		this.redirectPromises.forEach((redirectInfo) => {
			redirectInfo.resolve();
		});
		this.redirectPromises.clear();
		this.creationLocks.clear();

		if (this.errorProcessTimeout) {
			clearTimeout(this.errorProcessTimeout);
			this.errorProcessTimeout = null;
		}

		console.log("🔄 Token updated, all redirects cleared");
	}

	/**
	 * Clear token and redirect to login
	 */
	public clearToken() {
		this.request_token = undefined;
		this.showAuthAlert(401, "Session expired. Please login again.");
	}

	// Public API methods using the configured clients
	public getFrappeClient(): AxiosInstance {
		return this.mainClient;
	}

	public getBuyingClient(): AxiosInstance {
		return this.buyingClient;
	}

	public getSellingClient(): AxiosInstance {
		return this.sellingClient;
	}

	/**
	 * Submit document to Frappe
	 */
	public async frappeSubmit({ doc }: { doc: any }): Promise<any> {
		try {
			return await axios.post(
				appConfig.CLIENT,
				{ doc },
				{
					headers: {
						Authorization: `token ${this.request_token!}`,
						"Content-Type": "application/json",
					},
					timeout: 5000,
					timeoutErrorMessage: "Failed to Submit",
				}
			);
		} catch (error) {
			LeofreshError.notify({
				message:
					"Failed to submit " +
					doc.doctype +
					" " +
					doc.name +
					" " +
					extractFrappeErrorMessage(error),
			});
			throw error;
		}
	}

	/**
	 * Cancel/Delete document in Frappe
	 */
	public async frappeCancel({
		name,
		doctype,
	}: {
		name: string;
		doctype: string;
	}): Promise<{ [key: string]: any }> {
		try {
			const response: AxiosResponse<{ message: { [key: string]: any } }> =
				await this.mainClient.post(process.env.EXPO_PUBLIC_FRAPPE_DELETE!, {
					doctype,
					name,
				});
			return response.data.message;
		} catch (error) {
			LeofreshError.notify({
				message:
					"Failed to cancel " +
					doctype +
					" " +
					name +
					" " +
					extractFrappeErrorMessage(error),
			});
			throw error;
		}
	}

	/**
	 * Get warehouses for a company
	 */
	public async frappeGetWarehouses({
		company,
	}: {
		company: string;
	}): Promise<ReadWarehouseList[]> {
		try {
			const response: AxiosResponse<{
				message: { data: ReadWarehouseList[] };
			}> = await this.mainClient.post(appConfig.WAREHOUSE_URL, { company });

			return response.data.message.data;
		} catch (error: any) {
			LeofreshError.notify({
				message: error.message || "Failed to retrieve warehouses",
			});
			throw error;
		}
	}

	/**
	 * Construct invoice data from purchase order
	 */
	public async frappeConstructInvoiceData({
		purchaseOrder,
	}: {
		purchaseOrder: string;
	}): Promise<CreatePurchaseInvoices> {
		try {
			const response: AxiosResponse<{ message: CreatePurchaseInvoices }> =
				await this.mainClient.post(
					appConfig.GET_INVOICE_DATA,
					{ purchase_order: purchaseOrder },
					{
						timeout: 5000,
						timeoutErrorMessage: "Failed to pull invoice data",
					}
				);
			return response.data.message;
		} catch (error) {
			LeofreshError.notify({
				message: "Could not get Purchase Invoice data",
			});
			throw error;
		}
	}
}
