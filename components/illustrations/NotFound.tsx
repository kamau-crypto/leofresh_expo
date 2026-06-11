import React, { useEffect, useRef } from "react";
import { Animated, Easing, StyleSheet, View } from "react-native";
import Svg, { Defs, LinearGradient, Path, Stop } from "react-native-svg";

export function NotFound({ width = 200, height = 200 }) {
	// Animation Values
	const boxScale = useRef(new Animated.Value(0.8)).current;
	const floatY = useRef(new Animated.Value(0)).current;
	const shadowOpacity = useRef(new Animated.Value(0)).current;
	const lidOpacity = useRef(new Animated.Value(1)).current;

	useEffect(() => {
		// 1. Initial Reveal (Pop up)
		Animated.parallel([
			Animated.timing(boxScale, {
				toValue: 1,
				duration: 800,
				useNativeDriver: true,
				easing: Easing.out(Easing.back(1.5)), // Bouncy effect
			}),
			Animated.timing(shadowOpacity, {
				toValue: 0.2,
				duration: 800,
				useNativeDriver: true,
			}),
		]).start();

		// 2. Open the Flaps (Fade out effect instead of rotation)
		Animated.sequence([
			Animated.delay(500),
			Animated.timing(lidOpacity, {
				toValue: 0,
				duration: 1000,
				useNativeDriver: true,
				easing: Easing.bezier(0.25, 1, 0.5, 1),
			}),
		]).start();

		// 3. Floating Loop (Idle Animation)
		Animated.loop(
			Animated.sequence([
				Animated.timing(floatY, {
					toValue: -10,
					duration: 2000,
					easing: Easing.inOut(Easing.sin),
					useNativeDriver: true,
				}),
				Animated.timing(floatY, {
					toValue: 0,
					duration: 2000,
					easing: Easing.inOut(Easing.sin),
					useNativeDriver: true,
				}),
			])
		).start();
	}, [boxScale, shadowOpacity, lidOpacity, floatY]);

	return (
		<View style={styles.container}>
			<Animated.View
				style={{
					transform: [{ scale: boxScale }, { translateY: floatY }],
				}}
			>
				<Svg width={width} height={height} viewBox="0 0 200 200">
					<Defs>
						<LinearGradient id="boxGradient" x1="0" y1="0" x2="0" y2="1">
							<Stop offset="0" stopColor="#73bdf2" stopOpacity="1" />
							<Stop offset="1" stopColor="#5aa0d1" stopOpacity="1" />
						</LinearGradient>
						<LinearGradient id="innerGradient" x1="0" y1="0" x2="0" y2="1">
							<Stop offset="0" stopColor="#3d6e91" stopOpacity="1" />
							<Stop offset="1" stopColor="#2c526d" stopOpacity="1" />
						</LinearGradient>
					</Defs>

					{/* 1. Back of the Box (Static) */}
					<Path
						d="M50 80 L150 80 L150 150 L50 150 Z"
						fill="url(#innerGradient)"
					/>

					{/* 4. Front Body of the Box (Static) */}
					<Path
						d="M40 80 L160 80 L150 160 L50 160 Z"
						fill="url(#boxGradient)"
						stroke="#FFFFFF"
						strokeWidth="2"
						strokeLinejoin="round"
					/>

					{/* Front Flap (Folded Down Static) */}
					<Path
						d="M40 80 L160 80 L150 95 L50 95 Z"
						fill="#8ecbf5"
						opacity={0.8}
					/>
				</Svg>

				{/* Animated Lid - using Animated.View over SVG */}
				<Animated.View
					style={{
						position: "absolute",
						top: 0,
						left: 0,
						opacity: lidOpacity,
					}}
				>
					<Svg width={width} height={height} viewBox="0 0 200 200">
						{/* Left Flap */}
						<Path
							d="M50 80 L100 80 L90 40 L60 40 Z"
							fill="#8ecbf5"
							stroke="#4a90e2"
							strokeWidth="1"
						/>
						{/* Right Flap */}
						<Path
							d="M100 80 L150 80 L140 40 L110 40 Z"
							fill="#8ecbf5"
							stroke="#4a90e2"
							strokeWidth="1"
						/>
					</Svg>
				</Animated.View>
			</Animated.View>

			{/* Shadow Element */}
			<Animated.View
				style={[
					styles.shadow,
					{ opacity: shadowOpacity, transform: [{ scale: boxScale }] },
				]}
			/>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		alignItems: "center",
		justifyContent: "center",
	},
	shadow: {
		width: 120,
		height: 15,
		borderRadius: 50,
		backgroundColor: "black",
		marginTop: -20,
		zIndex: -1,
	},
});
