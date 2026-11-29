import { StyleSheet, View } from 'react-native';
import { useEffect, useState } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import InfoConnectComponent from './components/InfoConnectComponent';
import MenuComponent, { ActivePage } from './components/menu';
import WrapperComponent from '../Wrapper';
import { ConnectType, Stripe } from './components/WaveLine';

const gradientColors = {
  worked: ['#000000', 'hsl(224, 75%, 46%)', 'hsl(265, 100%, 47%)'],
  error: ['#000000', '#FF3737', '#FF3737'],
  default: ['#000000', '#000000', '#000000'],
} as const;

function ConnectPage() {
  const [connectionState] = useState<ConnectType>('worked');
  const colors = gradientColors[connectionState] ?? gradientColors.default;
  useEffect(() => {
    return () => {};
  }, [connectionState]);
  return (
    <WrapperComponent>
      <View style={styles.container}>
        <InfoConnectComponent country="Россия" speed="20" time="10:20" />
        <Stripe connectType={connectionState} />
        <MenuComponent active={ActivePage.connect} />
        <View style={{ height: 30 }} />
        <LinearGradient
          colors={colors}
          locations={[0, 0.64, 1]}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
          style={styles.bottomEffect}
          pointerEvents="none"
        />
      </View>
    </WrapperComponent>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: '80%',
    flexDirection: 'column',
    justifyContent: 'space-between',
    position: 'relative',
    zIndex: 2,
  },
  bottomEffect: {
    position: 'absolute',
    left: '-25%',
    right: '-25%',
    bottom: '-30%',
    height: '50%',
    transform: [{ rotate: '-20deg' }],
    zIndex: -1,
    opacity: 0.3,
  },
});

export default ConnectPage;
