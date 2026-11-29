import { Image, StyleSheet, Text, View } from 'react-native';

const ITEMS = [
  { icon: require('../../../assets/picture/logs.png'), label: 'Без логов' },
  { icon: require('../../../assets/picture/adds.png'), label: 'Без рекламы' },
  {
    icon: require('../../../assets/picture/servers.png'),
    label: 'Быстрые серверы',
  },
];

export default function ThreeStage() {
  return (
    <View style={styles.body}>
      <Text style={styles.title}>Приватность</Text>

      <View style={styles.containers}>
        {ITEMS.map(item => (
          <View key={item.label} style={styles.item}>
            <Image
              source={item.icon}
              style={styles.image}
              resizeMode="contain"
            />
            <Text style={styles.itemText}>{item.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  body: {
    flex: 1,
    marginTop: 30,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 34,
    fontWeight: '700',
    color: '#F3F5F2',
    textAlign: 'center',
  },
  containers: {
    flexDirection: 'column',
    justifyContent: 'space-around',
    alignItems: 'flex-start',
    width: '100%',
    height: '90%',
    marginTop: 24,
  },
  item: {
    alignItems: 'center',
    flex: 1,
    width: '100%',
    margin: 'auto',
    gap: 8,
  },
  image: {
    width: '100%',
    height: '60%',
  },
  itemText: {
    fontSize: 13,
    color: '#8B98A5',
    textAlign: 'center',
    fontFamily: 'Inter-SemiBold',
  },
});
