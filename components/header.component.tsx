import { StyleSheet, View } from 'react-native';
import LogoTop from './logo_top';

const Header = () => {
  return (
    <>
      <View style={styles.header}>
        <LogoTop />
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
  },
});
export default Header;
