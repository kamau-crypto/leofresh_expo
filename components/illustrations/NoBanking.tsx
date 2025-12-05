import React, { useEffect, useRef } from "react";
import { Animated, Easing, StyleSheet, View } from "react-native";
import Svg, {
	Circle,
	Defs,
	G,
	LinearGradient,
	Path,
	Rect,
	Stop,
	Text as SvgText,
} from "react-native-svg";

// We need to wrap SVG groupings in Animated Views to move them efficiently
const AnimatedView = Animated.createAnimatedComponent(View);

export const NoBankingAnimation = () => {
	// 1. Animation Value Definitions
	// Controls horizontal movement of the cash
	const cashTranslateX = useRef(new Animated.Value(0)).current;
	// Controls cash disappearing at the end
	const cashOpacity = useRef(new Animated.Value(1)).current;
	// Controls the pop-up effect of the red "No" sign
	const noSignScale = useRef(new Animated.Value(0)).current;
	// Controls the fade-in of the red "No" sign
	const noSignOpacity = useRef(new Animated.Value(0)).current;

	// 2. The Animation Sequence Definition
	const runAnimation = () => {
		// Reset values for looping
		cashTranslateX.setValue(0);
		cashOpacity.setValue(1);
		noSignScale.setValue(0);
		noSignOpacity.setValue(0);

		Animated.sequence([
			// Start parallel animations
			Animated.parallel([
				// Sequence A: Move the Cash
				Animated.sequence([
					// Move towards the bank over 2 seconds
					Animated.timing(cashTranslateX, {
						toValue: 200, // Distance to move right
						duration: 2000,
						useNativeDriver: true, // Important for performance
						easing: Easing.inOut(Easing.ease),
					}),
				]),

				// Sequence B: Fade out cash just before arrival
				Animated.sequence([
					Animated.delay(1600), // Wait until near the end of movement
					Animated.timing(cashOpacity, {
						toValue: 0,
						duration: 400,
						useNativeDriver: true,
					}),
				]),

				// Sequence C: Pop up the "No" Sign
				Animated.sequence([
					Animated.delay(1500), // Trigger just before cash arrives
					Animated.parallel([
						Animated.spring(noSignScale, {
							toValue: 1,
							friction: 6,
							tension: 40,
							useNativeDriver: true,
						}),
						Animated.timing(noSignOpacity, {
							toValue: 1,
							duration: 200,
							useNativeDriver: true,
						}),
					]),
				]),
			]),
			Animated.delay(1500), // Wait a moment before restarting loop
		]).start(() => runAnimation()); // Loop forever
	};

	// 3. Start animation on mount
	useEffect(() => {
		runAnimation();
		// Cleanup stop if unmounted (though start() callback handles loop)
		return () => cashTranslateX.stopAnimation();
	}, []);

	// 4. Interpolations for transforms
	const cashTransform = {
		transform: [{ translateX: cashTranslateX }],
	};

	// We scale from the center of the sign location (approx x=300, y=100 based on SVG coordinates below)
	// We use a trick of moving it to 0,0, scaling, then moving back.
	const noSignTransform = {
		transform: [
			{ translateX: 300 },
			{ translateY: 100 },
			{ scale: noSignScale },
			{ translateX: -300 },
			{ translateY: -100 },
		],
		opacity: noSignOpacity,
	};

	return (
		<View style={styles.container}>
			{/* Main SVG Canvas - viewBox defines our coordinate system (400 width x 200 height) */}
			<Svg height="250" width="100%" viewBox="0 0 400 200">
				<Defs>
					{/* Simple gradient for the bank building to give it depth */}
					<LinearGradient id="bankGrad" x1="0" y1="0" x2="0" y2="1">
						<Stop offset="0" stopColor="#cfd9df" stopOpacity="1" />
						<Stop offset="1" stopColor="#e2ebf0" stopOpacity="1" />
					</LinearGradient>
				</Defs>

				{/* --- THE FLOOR --- */}
				<Rect x="0" y="180" width="400" height="20" fill="#e0e0e0" />

				{/* --- THE BANK (Static on the right) --- */}
				<G transform="translate(220, 40)">
					{/* Building Body */}
					<Rect
						x="0"
						y="40"
						width="140"
						height="100"
						fill="url(#bankGrad)"
						stroke="#7f8c8d"
						strokeWidth="2"
					/>
					{/* Roof */}
					<Path
						d="M -10 40 L 70 0 L 150 40 Z"
						fill="#95a5a6"
						stroke="#7f8c8d"
						strokeWidth="2"
					/>
					{/* Columns */}
					<Rect x="20" y="50" width="15" height="90" fill="#bdc3c7" />
					<Rect x="62.5" y="50" width="15" height="90" fill="#bdc3c7" />
					<Rect x="105" y="50" width="15" height="90" fill="#bdc3c7" />
					{/* "BANK" Text */}
					<SvgText
						x="70"
						y="30"
						fill="#ecf0f1"
						fontSize="16"
						fontWeight="bold"
						textAnchor="middle"
					>
						BANK
					</SvgText>
					{/* Doorway representing deposit slot */}
					<Rect x="55" y="100" width="30" height="40" fill="#34495e" />
				</G>
			</Svg>

			{/* --- ANIMATED ELEMENTS LAYERED ON TOP --- */}

			{/* 1. THE CASH (Moving Element) */}
			{/* We position this absolutely so it sits on top of the SVG canvas, then animate its transform */}
			<AnimatedView
				style={[
					styles.overlayElement,
					{ left: 20, top: 100 },
					cashTransform,
					{ opacity: cashOpacity },
				]}
			>
				<Svg height="60" width="80" viewBox="0 0 80 60">
					<G>
						{/* Stack effect back bill */}
						<Rect
							x="5"
							y="0"
							width="70"
							height="40"
							rx="4"
							fill="#81C784"
							stroke="#388E3C"
							strokeWidth="2"
							transform="rotate(5, 40, 20)"
						/>
						{/* Main front bill */}
						<Rect
							x="0"
							y="10"
							width="75"
							height="45"
							rx="4"
							fill="#4CAF50"
							stroke="#2E7D32"
							strokeWidth="2"
						/>
						{/* Dollar Sign Center */}
						<Circle cx="37.5" cy="32.5" r="15" fill="#A5D6A7" />
						<SvgText
							x="37.5"
							y="40"
							fill="#1B5E20"
							fontSize="24"
							fontWeight="bold"
							textAnchor="middle"
						>
							$
						</SvgText>
					</G>
				</Svg>
			</AnimatedView>

			{/* 2. THE "NO" SIGN (Pop-up Element) */}
			{/* Positioned centered over the bank door area */}
			<AnimatedView
				style={[
					styles.overlayElement,
					{ left: 0, top: 0, width: "100%", height: 250 },
					noSignTransform,
				]}
			>
				{/* We use a large viewBox here to match the main SVG so coordinates align easily */}
				<Svg height="100%" width="100%" viewBox="0 0 400 250">
					{/* Centered roughly over the bank door (x=290, y=130 in base coordinates) */}
					<G transform="translate(290, 130)">
						{/* The Red Circle */}
						<Circle
							cx="0"
							cy="0"
							r="40"
							fill="none"
							stroke="#e74c3c"
							strokeWidth="10"
							opacity={0.9}
						/>
						{/* The Diagonal Line */}
						<Path
							d="M -28 -28 L 28 28"
							stroke="#e74c3c"
							strokeWidth="10"
							strokeLinecap="round"
							opacity={0.9}
						/>
					</G>
				</Svg>
			</AnimatedView>
		</View>
	);
};

const styles = StyleSheet.create({
	container: {
		backgroundColor: "#f0f2f5",
		alignItems: "center",
		justifyContent: "center",
		padding: 20,
		height: 300, // Fixed height for the container area
	},
	// Used to layer animated views on top of the base SVG
	overlayElement: {
		position: "absolute",
	},
});
