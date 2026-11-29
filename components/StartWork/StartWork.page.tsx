import { Image, Linking, StyleSheet, Text, View } from 'react-native';
import ButtonComponent from '../ui/button';
import Polisy from './policy';
import WrapperComponent from '../Wrapper';
import { useNavigation } from '@react-navigation/native';

const open = (url: string) => Linking.openURL(url);

export default function StartWorkPage() {
  const navigation = useNavigation();

  return (
    <WrapperComponent>
      <View style={styles.body}>
        <View>
          <Text style={styles.title}>Старт</Text>
          <Text style={styles.subtitle}>Подключись за 30 секунд</Text>
        </View>

        <View style={styles.containers}>
          <Image
            source={require('../../assets/picture/phone.png')}
            style={styles.image}
            resizeMode="contain"
          />
        </View>

        <View style={styles.buttons}>
          <ButtonComponent
            text="Открыть бота и оформить"
            cb={() => open('https://yawd.com')}
            textStyle={{ color: 'white' }}
            buttonStyle={styles.primaryButton}
          />
          <ButtonComponent
            text="Уже есть подписка?"
            textStyle={{ color: '#8194CF' }}
            cb={() => navigation.navigate('Auth')}
            buttonStyle={styles.secondaryButton}
          />
        </View>
        <Polisy />
      </View>
    </WrapperComponent>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  body: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 20,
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
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '50%',
  },
  image: {
    width: '100%',
  },
  buttons: {
    width: '100%',
    gap: 12,
  },
  primaryButton: {
    backgroundColor: '#05267D',
    width: '100%',
  },
  secondaryButton: {
    backgroundColor: '#172124',
    width: '100%',
  },
});
