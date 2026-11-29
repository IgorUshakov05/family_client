import { StyleSheet, View } from 'react-native';
import Svg, { Defs, RadialGradient, Stop, Ellipse } from 'react-native-svg';

function GlowSpot({ id, color }: { id: string; color: string }) {
  return (
    <Svg style={StyleSheet.absoluteFill} width="100%" height="100%">
      <Defs>
        <RadialGradient id={id} cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor={color} stopOpacity="0.9" />
          <Stop offset="0.3" stopColor={color} stopOpacity="0.35" />
          <Stop offset="1" stopColor={color} stopOpacity="0" />
        </RadialGradient>
      </Defs>
      <Ellipse cx="50%" cy="50%" rx="50%" ry="50%" fill={`url(#${id})`} />
    </Svg>
  );
}
const BackgroudGradient = () => {
  return (
    <>
      <View style={styles.gradients}>
        <View style={styles.gr1}>
          <GlowSpot id="spotLeft" color="#8800F0" />
        </View>
        <View style={styles.gr2}>
          <GlowSpot id="spotRight" color="#8800F0" />
        </View>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  gradients: {
    ...StyleSheet.absoluteFill,
    // backgroundColor: 'red',
  },

  gr1: {
    position: 'absolute',
    left: -200,
    top: '15%',
    width: '90%',
    height: '50%',
  },
  gr2: {
    position: 'absolute',
    right: -200,
    top: '10%',
    width: '100%',
    height: '80%',
  },
});
export default BackgroudGradient;
