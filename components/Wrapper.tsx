import { StyleSheet, useWindowDimensions, View } from 'react-native';
import { ReactNode } from 'react';
import Header from './header.component';

function WrapperComponent({ children }: { children: ReactNode }) {
  const { height } = useWindowDimensions();

  return (
    <View style={styles.containerMain}>
      <View style={[styles.card, { minHeight: height * 0.86 }]}>
        <Header />
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  containerMain: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  card: {
    width: '100%',
    justifyContent: 'space-between',
  },
});

export default WrapperComponent;
