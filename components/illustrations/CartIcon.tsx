import React, { useEffect, useRef } from "react";
import { Animated, Easing, StyleSheet, View } from "react-native";
import Svg, { G, Path, SvgProps } from "react-native-svg";

export const CartIcon = (props: SvgProps) => {
	const floatY = useRef(new Animated.Value(0)).current;
	const opacity = useRef(new Animated.Value(0)).current;
	const translateX = useRef(new Animated.Value(300)).current; // Start from right

	useEffect(() => {
		// Initial Entrance: Slide in + Fade in
		Animated.parallel([
			Animated.timing(translateX, {
				toValue: 0,
				duration: 800,
				useNativeDriver: true,
				easing: Easing.out(Easing.back(1.5)), // Add a slight overshoot for a "stop" effect
			}),
			Animated.timing(opacity, {
				toValue: 1,
				duration: 800,
				useNativeDriver: true,
			}),
		]).start();

		// Floating loop (starts immediately but runs continuously)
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
	}, []);

	return (
		<View style={styles.container}>
			<Animated.View
				style={{
					opacity,
					transform: [{ translateY: floatY }, { translateX: translateX }],
				}}
			>
				<Svg
					width="200px"
					height="200px"
					viewBox="-12 -12 48.00 48.00"
					fill="none"
					{...props}
				>
					<G id="SVGRepo_bgCarrier" strokeWidth={0}>
						<Path
							transform="translate(-12, -12), scale(1.5)"
							d="M16,26.397541723707143C19.89292089176005,26.84853087891274,24.21397209261156,29.72203452861892,27.27528851050066,27.27528851050066C30.363247431835475,24.807248568357558,29.499165234810302,19.922579286228444,29.009182378868847,16C28.59077572448807,12.650427140882886,27.135683528139364,9.63793243708071,24.77121133812925,7.228788661870755C22.38018207176436,4.792586071819084,19.409579201536094,2.9089692122315456,16,2.7450372725725174C12.432992795170861,2.5735362235275416,9.014751256254145,3.973496248942579,6.342751719589348,6.342751719589344C3.487635573824985,8.874376240800004,0.902993660271528,12.187020617500693,1.0513147674500942,15.999999999999996C1.196377968580814,19.72922644384573,4.002130384095768,22.803038510884893,7.065935310928204,24.934064689071793C9.64133095304442,26.725378321500806,12.883730555907118,26.036526495537668,16,26.397541723707143"
							fill="#d5e3ff"
							strokeWidth={0}
						/>
					</G>
					<G
						id="SVGRepo_tracerCarrier"
						strokeLinecap="round"
						strokeLinejoin="round"
					/>
					<G id="SVGRepo_iconCarrier">
						<Path
							d="M7.5 18C8.32843 18 9 18.6716 9 19.5C9 20.3284 8.32843 21 7.5 21C6.67157 21 6 20.3284 6 19.5C6 18.6716 6.67157 18 7.5 18Z"
							stroke="#215fa6"
							strokeWidth={1.5}
						/>
						<Path
							d="M16.5 18.0001C17.3284 18.0001 18 18.6716 18 19.5001C18 20.3285 17.3284 21.0001 16.5 21.0001C15.6716 21.0001 15 20.3285 15 19.5001C15 18.6716 15.6716 18.0001 16.5 18.0001Z"
							stroke="#215fa6"
							strokeWidth={1.5}
						/>
						<Path
							d="M13 13V11M13 11V9M13 11H15M13 11H11"
							stroke="#215fa6"
							strokeWidth={1.5}
							strokeLinecap="round"
						/>
						<Path
							d="M2 3L2.26121 3.09184C3.5628 3.54945 4.2136 3.77826 4.58584 4.32298C4.95808 4.86771 4.95808 5.59126 4.95808 7.03836V9.76C4.95808 12.7016 5.02132 13.6723 5.88772 14.5862C6.75412 15.5 8.14857 15.5 10.9375 15.5H12M16.2404 15.5C17.8014 15.5 18.5819 15.5 19.1336 15.0504C19.6853 14.6008 19.8429 13.8364 20.158 12.3075L20.6578 9.88275C21.0049 8.14369 21.1784 7.27417 20.7345 6.69708C20.2906 6.12 18.7738 6.12 17.0888 6.12H11.0235M4.95808 6.12H7"
							stroke="#215fa6"
							strokeWidth={1.5}
							strokeLinecap="round"
						/>
					</G>
				</Svg>
			</Animated.View>
		</View>
	);
};

const styles = StyleSheet.create({
	container: {
		alignItems: "center",
		justifyContent: "center",
	},
});
