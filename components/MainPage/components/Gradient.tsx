import LinearGradient from 'react-native-linear-gradient';
import { StyleSheet } from 'react-native';

export function Gradient() {
  return (
    <LinearGradient
      colors={['#0029F9', '#1E4ECE']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.box}
    />
  );
}

const styles = StyleSheet.create({
  box: {
    width: '100%',
    height: 200,
  },
});