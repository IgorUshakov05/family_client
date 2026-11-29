import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import LeaveAndAdd from './LeaveAndAddUser';
import ButtonComponent from '../../ui/button';
import ModalWindow from './Modal';
import ScreenExit from './ExitScreen.modal';

const FamilySetting = () => {
  const [modal, setModal] = useState(false);

  return (
    <>
      <ModalWindow
        visible={modal}
        onClose={() => setModal(false)}
        closeOnBackdrop
      >
        <ScreenExit onClose={() => setModal(false)} />
      </ModalWindow>

      <View style={styles.container}>
        <LeaveAndAdd
          pic={require('../../../assets/picture/love.png')}
          text="Семья не обязательно про кровь"
          setting={{
            text: 'Пригласить участника',
            cb: () => {},
            buttonStyle: {
              backgroundColor: '#05267D',
              width: '50%',
              height: 50,
              paddingHorizontal: 0,
            },
            textStyle: { color: 'white', fontSize: 14 },
          }}
        />
        <LeaveAndAdd
          pic={require('../../../assets/picture/bad.png')}
          text="Нельзя отворачиваться от семьи"
          setting={{
            text: 'Покинуть семью',
            cb: () => {},
            buttonStyle: {
              backgroundColor: 'black',
              width: '50%',
              height: 50,
              borderColor: '#1E4ECE',
              borderWidth: 1,
              borderStyle: 'solid',
              paddingHorizontal: 0,
            },
            textStyle: { color: '#1E4ECE', fontSize: 14 },
          }}
        />
        <ButtonComponent
          text="Выйти"
          cb={() => setModal(true)} // ← открывает модалку
          buttonStyle={{ backgroundColor: '#240001b9' }}
          textStyle={{ color: '#810c0e' }}
        />
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    gap: 20,
  },
});

export default FamilySetting;
