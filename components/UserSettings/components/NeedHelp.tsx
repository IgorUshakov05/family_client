import { Image, StyleSheet, Text, View } from 'react-native';
import SocialButtons from './Links';

const Help = () => {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.headerTitle}>Нужна помощь?</Text>
      <Text style={styles.discount}>
        Мы на связи и готовы помочь. Быстро ответим на вопросы, разберёмся с
        подключением, оплатой или составом семьи — и подскажем, что делать, если
        что-то не работает.
      </Text>
      <View style={styles.container}>
        <View style={styles.imageWrapper}>
          <Image
            source={require('../../../assets/picture/hunteam.png')}
            style={styles.image}
            resizeMode="contain"
          />
        </View>
        <Text style={[styles.discount, styles.flex]}>
          Обычно отвечаем в течение нескольких минут в рабочее время
        </Text>
      </View>
      <SocialButtons />
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    gap: 8,
    marginTop: 50,
  },
  headerTitle: {
    color: '#fff',
    fontFamily: 'Inter_18pt-SemiBold',
    fontWeight: '500',
    flexShrink: 1,
    fontSize: 35,
    lineHeight: 38,
    textAlign: 'center',
  },
  container: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 5,
    marginTop: 20,
  },
  imageWrapper: {
    width: '50%',
    alignItems: 'center',
    height: 120,
    justifyContent: 'center',
  },
  image: {
    width: '100%',
  },

  discount: {
    color: '#8A9799',
    fontFamily: 'Inter_24pt-Thin',
    fontSize: 15,
    marginTop: 20,
    lineHeight: 20,
  },
  flex: {
    flex: 1, // 2. текст забирает оставшееся место
    flexShrink: 1,
    margin: 0,
    textAlign: 'left',
  },
});

export default Help;
