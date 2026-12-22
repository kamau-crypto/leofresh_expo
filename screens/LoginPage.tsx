import {
	LeoFreshFieldForm,
	type LeoFreshInputRef,
	useLeoFreshTheme,
	useSession,
} from "@/components";
import { Login, LoginSchema } from "@/constants";
import { appConfig } from "@/utils/config";
import { hideKeyboard } from "@/utils/keyboard";
import { zodResolver } from "@hookform/resolvers/zod";
import Constants from "expo-constants";
import { Link, useRouter } from "expo-router";
import React, { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { Image, StyleSheet, View } from "react-native";
import { Button, Text } from "react-native-paper";
import z from "zod";

const defaultValues: Login = {
	username: "",
	password: "",
};

export function LoginPage() {
	const router = useRouter();
	const [isLoading, setIsLoading] = useState<boolean>(false);
	const [formError, setFormError] = useState<string | null>(null);
	const passwordRef = useRef<LeoFreshInputRef>(null);
	const { signIn } = useSession();
	const { theme } = useLeoFreshTheme();

	const version = Constants.expoConfig?.version;
	const {
		control,
		formState: { errors },
		handleSubmit,
	} = useForm<Login>({
		resolver: zodResolver(LoginSchema),
		defaultValues,
	});

	const handleLogin = async (data: z.infer<typeof LoginSchema>) => {
		hideKeyboard();
		setFormError(null);
		try {
			setIsLoading(true);
			await signIn({
				password: data.password,
				username: data.username,
			});
			router.replace("/");
		} catch (error) {
			setFormError("Invalid Credentials Provided");
		} finally {
			setIsLoading(false);
		}
	};

	const submitLogin = handleSubmit(handleLogin);

	return (
		<View style={styles.form}>
			<View style={styles.brand}>
				<Image
					style={styles.image}
					resizeMode="contain"
					source={require("@/assets/leofresh/logo1.png")}
				/>
				<Text
					variant="headlineSmall"
					style={[styles.title, { color: theme.colors.onBackground }]}
				>
					Sign in to BizMaji
				</Text>
				<Text
					variant="bodyMedium"
					style={{ color: theme.colors.onSurfaceVariant }}
				>
					Welcome back
				</Text>
			</View>
			{formError && (
				<View
					accessibilityRole="alert"
					style={[
						styles.errorBanner,
						{ backgroundColor: theme.colors.errorContainer },
					]}
				>
					<Text
						variant="bodyMedium"
						style={{ color: theme.colors.onErrorContainer }}
					>
						{formError}
					</Text>
				</View>
			)}
			<LeoFreshFieldForm
				containerStyle={styles.field}
				left="account"
				style={styles.input}
				name="username"
				control={control}
				error={errors.username}
				labelText="User Name"
				autoCapitalize="none"
				autoCorrect={false}
				autoComplete="username"
				textContentType="username"
				returnKeyType="next"
				onSubmitEditing={() => passwordRef.current?.focus()}
			/>
			<LeoFreshFieldForm
				containerStyle={styles.field}
				inputRef={passwordRef}
				left="lock"
				name="password"
				style={styles.input}
				control={control}
				error={errors.password}
				labelText="Password"
				right="eye"
				autoCapitalize="none"
				autoCorrect={false}
				autoComplete="current-password"
				textContentType="password"
				returnKeyType="done"
				onSubmitEditing={() => {
					void submitLogin();
				}}
			/>
			<Button
				style={styles.button}
				contentStyle={styles.buttonContent}
				loading={isLoading}
				disabled={isLoading}
				icon="login"
				mode="contained"
				onPress={() => {
					void submitLogin();
				}}
			>
				Login
			</Button>
			<Link href="/forgot-password" asChild>
				<Text
					variant="bodyMedium"
					style={[styles.link, { color: theme.colors.primary }]}
				>
					Forgot password?
				</Text>
			</Link>
			<View style={styles.footer}>
				<Text
					variant="labelSmall"
					style={[styles.footerText, { color: theme.colors.onSurfaceVariant }]}
				>
					v{version}
				</Text>
				{__DEV__ && (
					<Text
						variant="labelSmall"
						numberOfLines={1}
						ellipsizeMode="middle"
						style={[
							styles.footerText,
							{ color: theme.colors.onSurfaceVariant },
						]}
					>
						{process.env.NODE_ENV} · {appConfig.PUBLIC_URL}
					</Text>
				)}
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	form: {
		width: "100%",
		maxWidth: 420,
		alignSelf: "center",
		rowGap: 16,
	},
	brand: {
		alignItems: "center",
		rowGap: 6,
	},
	image: {
		height: 96,
		width: "100%",
	},
	title: {
		fontWeight: "bold",
		textAlign: "center",
	},
	field: {
		margin: 0,
	},
	input: {
		borderRadius: 10,
		width: "100%",
	},
	button: {
		marginTop: 8,
		borderRadius: 12,
	},
	buttonContent: {
		minHeight: 48,
	},
	link: {
		textAlign: "center",
		textDecorationLine: "underline",
		fontWeight: "600",
	},
	footer: {
		alignItems: "center",
		rowGap: 2,
	},
	footerText: {
		textAlign: "center",
		fontSize: 11,
	},
	errorBanner: {
		paddingHorizontal: 12,
		paddingVertical: 10,
		borderRadius: 10,
	},
});
