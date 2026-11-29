import { StyleSheet, Text, View } from 'react-native';
import ButtonComponent from '../../ui/button';

const ScreenExit = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Выход из аккаунта</Text>

      <Text style={styles.description}>
        Не переживайте, вы ничего не теряете. Вы можете зайти в аккаунт позже —
        подписка не удаляется и остаётся за вами.
      </Text>

      <Text style={styles.footer}>Мы всегда вас ждем&lt;3</Text>
      <ButtonComponent
        text="Выйти"
        textStyle={{ color: 'white' }}
        buttonStyle={{ backgroundColor: '#B30003', width: '100%', marginTop: 20 }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: 12,
  },
  title: {
    color: '#fff',
    fontFamily: 'Inter_18pt-SemiBold',
    fontSize: 20,
    lineHeight: 26,
    textAlign: 'center',
  },
  description: {
    color: '#8A9799',
    fontFamily: 'Inter_18pt-Regular',
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
  },
  footer: {
    color: '#8A9799',
    fontFamily: 'Inter_18pt-Regular',
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
    marginTop: 4,
  },
});

export default ScreenExit;
