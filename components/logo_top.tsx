import { StyleSheet, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

const LogoTop = () => {
  return (
    <View style={styles.container}>
      <Svg width={20} height={21} viewBox="0 0 20 21" fill="none">
        <Path
          d="M7.63668 21L8.0776 13.9453L2.36332 17.901L0 13.599L6.1552 10.5L0 7.40104L2.36332 3.09896L8.0776 7.05469L7.63668 0H12.381L11.9224 7.05469L17.6367 3.09896L20 7.40104L13.8624 10.5L20 13.599L17.6367 17.901L11.9224 13.9453L12.381 21H7.63668Z"
          fill="#1E4ECE"
        />
      </Svg>

      <Text style={styles.family}>family</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  family: {
    fontSize: 30,
    fontWeight: '600',
    color: 'rgba(243, 245, 242, 0.6)',
    letterSpacing: -0.5,
  },
});

export default LogoTop;
