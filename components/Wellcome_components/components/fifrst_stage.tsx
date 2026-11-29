import { useEffect, useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

export default function FirstStage() {
  const [opacity, setOpacity] = useState(1);
  useEffect(() => {
    return () => {
      setOpacity(0);
    };
  }, []);
  return (
    <View style={[styles.body, { opacity: opacity }]}>
      <View>
        <Text style={styles.title}>Вместе — выгоднее</Text>
        <Text style={styles.subtitle}>
          Каждый добавленный участник делает подписку дешевле
        </Text>
      </View>
      <View style={styles.containers}>
        <Image
          source={require('../../../assets/picture/300.png')}
          style={styles.image}
          resizeMode="contain"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  body: {
    flex: 1,
    marginTop: 30,
    justifyContent: 'space-between',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 34,
    fontWeight: '700',
    color: '#F3F5F2',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 22,
    fontFamily: 'Inter-SemiBold',
    marginTop: 10,
    color: '#8B98A5',
    textAlign: 'center',
  },
  containers: {
    height: 'auto',
    width: '160%',
    marginTop: '-50%',

    marginRight: '-30%',
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
});
