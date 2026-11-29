import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';

const Polisy = () => {
  const open = (url: string) => Linking.openURL(url);

  return (
    <View style={styles.row}>
      <Pressable onPress={() => open('https://youtube.com')}>
        <Text style={styles.link}>Условия</Text>
      </Pressable>

      <View style={styles.divider} />

      <Pressable onPress={() => open('https://youtube.com')}>
        <Text style={styles.link}>Политика</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  link: {
    color: '#172124',
    fontSize: 12,
    paddingHorizontal: 12,
  },
  divider: {
    width: 1,
    height: 14,
    backgroundColor: '#172124',
  },
});

export default Polisy;
