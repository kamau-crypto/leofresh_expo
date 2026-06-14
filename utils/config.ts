//Config credentials for the app. These are end point credentials for the application that allow for the development of app environments within my application. They are placed here for future environment safety.
// const URL = "https://test.leofresh.co.ke";
const URL = "http://192.168.100.11:8000";
const API = `${URL}/api`;

export const appConfig = {
	PUBLIC_URL: URL,
	API: API,
	FRAPPE_URL: `${API}/resource`,
	CLIENT: `${API}/method/frappe.client.submit`,
	CANCEL: `${API}/method/frappe.client.cancel`,
	LOGIN_URL: `${API}/method/leofresh.api.login`,
	FORGOT_PASSWORD: `${API}/method/leofresh.api.reset_email_password`,
	CHANGE_PASSWORD: `${API}/method/leofresh.api.change_password`,
	WAREHOUSE_URL: `${API}/method/leofresh.api.get_warehouses`,
	BUYING_URL: `${API}/method/leofresh.api.buying_item_prices`,
	SELLING_URL: `${API}/method/leofresh.api.selling_item_prices`,
	GET_INVOICE_DATA: `${API}/method/leofresh.api.get_purchase_invoice_data`,
	EXPENSES_URL: `${API}/method/leofresh.api.retrieve_expenses`,
	SALES_ORDER_DELIVERY_NOTE: `${API}/method/leofresh.api.sales_orders_delivery_notes`,
	MATERIAL_REQUEST_DELIVERY_NOTES: `${API}/method/leofresh.api.material_request_delivery_notes`,
};
