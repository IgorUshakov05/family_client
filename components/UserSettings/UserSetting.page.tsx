import { ScrollView, StyleSheet, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import WrapperComponent from '../Wrapper';
import InfoBlock from './components/InfoBlock';
import CurrentTariffInfo from './components/CurrentTariffInfo';
import MenuComponent, { ActivePage } from '../MainPage/components/menu';
import FamilySetting from './components/FamilySatting';
import Help from './components/NeedHelp';
import Polisy from '../StartWork/policy';

export default function UserFamilySettings() {
  return (
    <WrapperComponent>
      <View style={styles.container}>
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <InfoBlock />
          <CurrentTariffInfo />
          <FamilySetting />
          <Help />
          <Polisy />
        </ScrollView>

        <LinearGradient
          colors={['rgba(0,0,0,1)', 'rgba(0,0,0,0)']}
          style={styles.blurTop}
          pointerEvents="none"
        />

        <LinearGradient
          colors={['rgba(0,0,0,0)', 'rgba(0,0,0,1)']}
          style={styles.blurBottom}
          pointerEvents="none"
        />

        <MenuComponent active={ActivePage.family} />
      </View>
    </WrapperComponent>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 10,
    position: 'relative',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    flexDirection: 'column',
    gap: 40,
    paddingTop: 30,
    paddingBottom: 120,
  },
  blurTop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 80,
    zIndex: 10,
  },
  blurBottom: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 140,
    zIndex: 10,
  },
});
