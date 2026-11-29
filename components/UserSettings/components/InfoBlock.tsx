import { Image, ImageBackground, StyleSheet, Text, View } from 'react-native';

const InfoBlock = () => {
  return (
    <ImageBackground
      source={require('../../../assets/picture/fone.png')}
      style={styles.background}
      imageStyle={styles.backgroundImage}
      resizeMode="cover"
    >
      <View style={styles.infoBlock}>
        <View style={styles.header}>
          <Text style={styles.title}>Семья — это выгодно</Text>
          <Text style={styles.discount}>-25%</Text>
        </View>

        <View style={styles.content}>
          <Text style={styles.description}>
            Подключайте свою семью и платите меньше, с каждым подключённым
            участником размер стоимости подписки сокращается
          </Text>
          <View style={styles.imageWrapper}>
            <Image
              source={require('../../../assets/picture/threeHundred.png')}
              style={styles.image}
              resizeMode="contain"
            />
          </View>
        </View>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    width: '100%',
    borderRadius: 16,
    overflow: 'hidden',
  },
  backgroundImage: {
    borderRadius: 16, 
  },
  infoBlock: {
    width: '100%',
    padding: 16,
    gap: 10,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  title: {
    color: '#fff',
    fontFamily: 'Inter_18pt-SemiBold',
    fontWeight: '500',
    flexShrink: 1,
    width: '70%',
    fontSize: 35,
    lineHeight: 38, 
    textAlign: 'left',
  },
  discount: {
    color: '#1E4ECE',
    fontSize: 14,
    paddingHorizontal: 9,
    paddingVertical: 7,
    borderRadius: 50,
    backgroundColor: 'white',
    fontWeight: '800',
    marginLeft: 12,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  description: {
    color: '#FFFFFFA6',
    fontSize: 14,
    width: '55%',
    lineHeight: 20,
  },
  imageWrapper: {
    width: '45%',
    position: 'relative',
  },
  image: {
    position: 'absolute',
    bottom: 0,
    marginLeft: '-10%',
    width: '115%',
    height: '80%',
  },
});

export default InfoBlock;
