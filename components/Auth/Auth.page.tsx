import { StyleSheet, Text, TextInput, View, Pressable } from 'react-native';
import ButtonComponent from '../ui/button';
import Polisy from '../StartWork/policy';
import WrapperComponent from '../Wrapper';
import { useNavigation } from '@react-navigation/native';

export default function AuthPage() {
  const navigation = useNavigation();
  return (
    <WrapperComponent>
      <View style={styles.body}>
        <View>
          <Text style={styles.title}>Вход</Text>
          <Text style={styles.subtitle}>Осталось ввести логин и пароль</Text>
        </View>

        <View style={styles.form}>
          <TextInput
            style={styles.input}
            placeholder="ЛОГИН"
            placeholderTextColor="#5C6672"
          />
          <TextInput
            style={styles.input}
            placeholder="ПАРОЛЬ"
            placeholderTextColor="#5C6672"
            secureTextEntry
          />

          <Pressable style={styles.forgotWrap}>
            <Text style={styles.forgot}>Забыли пароль?</Text>
          </Pressable>

          <View style={styles.buttons}>
            <ButtonComponent
              buttonStyle={styles.notHaveAccount}
              text="У меня нет аккаунта"
              textStyle={{ color: '#8194CF', fontSize: 13 }}
            />
            <ButtonComponent
              text="Продолжить"
              textStyle={{ color: '#FFF' }}
              buttonStyle={styles.primaryButton}
            />
          </View>
          <ButtonComponent
            cb={() => navigation.goBack()}
            text="Назад"
            textStyle={{ color: '#172124' }}
          />
        </View>

        <Polisy />
      </View>
    </WrapperComponent>
  );
}

const styles = StyleSheet.create({
  body: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 20,
    paddingBottom: 12,
  },
  title: {
    fontSize: 34,
    fontWeight: '700',
    color: '#F3F5F2',
    textAlign: 'center',
  },
  buttons: {
    display: 'flex',
    flexDirection: 'row',
    gap: 5,
    marginTop: 30,
  },
  notHaveAccount: {
    width: '50%',
    backgroundColor: '#172124',
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 22,
    fontFamily: 'Inter_18pt-SemiBold',
    marginTop: 10,
    color: '#8B98A5',
    textAlign: 'center',
  },
  form: {
    width: '100%',
    gap: 10,
    marginTop: -40,
  },
  input: {
    height: 48,
    width: '100%',
    borderRadius: 12,
    paddingHorizontal: 14,
    backgroundColor: 'black',
    borderColor: '#17212497',
    borderWidth: 1,
    color: '#EDF1FF',
    fontFamily: 'Inter_18pt-Light',
    fontSize: 14,
  },
  activeInput: {
    borderColor: 'white',
  },
  forgotWrap: {
    alignSelf: 'flex-start',
  },
  forgot: {
    color: 'white',
    fontSize: 14,
  },
  primaryButton: {
    backgroundColor: '#05267D',
    width: '50%',
  },
  noAccountWrap: {
    width: '100%',
    backgroundColor: 'red',
    alignSelf: 'flex-start',
  },
  noAccount: {
    color: '#8B98A5',
    fontSize: 14,
  },
  backButton: {
    alignSelf: 'flex-start',
    paddingVertical: 8,
  },
  backText: {
    color: '#8194CF',
    fontSize: 15,
  },
});
