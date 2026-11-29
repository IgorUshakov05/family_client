import { StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import ButtonMenu from './button';
import HomeIcon from './HomeSVG';
import HeartIcon from './HeartSVG';

export enum ActivePage {
  family,
  connect,
}

const MenuComponent = ({ active }: { active: ActivePage }) => {
  const navigation = useNavigation();

  const ITEMS = [
    {
      icon: <HomeIcon />,
      label: 'Главная',
      cb: () => navigation.navigate('Connect'),
    },
    {
      text: 'Старт',
      label: 'Старт',
    },
    {
      icon: <HeartIcon />,
      label: 'Семья',
      cb: () => navigation.navigate('Family'),
    },
  ];

  const activeIndex = active === ActivePage.connect ? 0 : 2;

  return (
    <View style={styles.containerMenu}>
      <View style={styles.menu}>
        {ITEMS.map((item, i) => (
          <ButtonMenu
            key={i}
            text={item.text}
            icon={item.icon}
            accessibilityLabel={item.label}
            isActive={activeIndex === i}
            cb={item.cb}
          />
        ))}
      </View>

      <View style={styles.bottomText}>
        {ITEMS.map((item, i) => (
          <Text key={i} style={styles.textUnderButton}>
            {item.label}
          </Text>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  containerMenu: {
    width: '90%',
    alignSelf: 'center',
    zIndex: 99,
    bottom: 0,
    elevation: 99,
    position: 'absolute',
  },
  menu: {
    height: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#172124',
    borderRadius: 15,
    paddingHorizontal: 16,
  },
  bottomText: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
    paddingHorizontal: 16,
  },
  textUnderButton: {
    fontFamily: 'Inter-18pt-Light',
    color: '#8A9799',
    fontSize: 13,
  },
});

export default MenuComponent;
