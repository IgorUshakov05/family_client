import { Image, StyleSheet, Text, View } from 'react-native';

const ITEMS = [
  {
    icon: require('../../../assets/picture/tg.png'),
    label: 'Подключитесь к нашему боту в Telegram и получите ключ',
  },
  {
    icon: require('../../../assets/picture/friends.png'),
    label: 'Добавьте участников чтобы получить скидку на старте',
  },
  {
    icon: require('../../../assets/picture/palm.png'),
    label:
      'Кайфуйте от стабильности и отсутствия необходимости поиска VPN на каждую неделю',
  },
];

export default function TwoStage() {
  return (
    <View style={styles.body}>
      <Text style={styles.title}>Как работает</Text>

      <View style={styles.containers}>
        {ITEMS.map((item, i) => {
          const isLeft = i % 2 === 0;
          return (
            <View
              key={item.label}
              style={[
                styles.item,
                { flexDirection: isLeft ? 'row' : 'row-reverse' },
              ]}
            >
              <Image
                source={item.icon}
                style={styles.image}
                resizeMode="contain"
              />
              <Text
                style={[
                  styles.itemText,
                  { textAlign: !isLeft ? 'right' : 'left' },
                ]}
              >
                {item.label}
              </Text>
            </View>
          );
        })}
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
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    width: '100%',
    marginTop: '-10%',
    height: '90%',
  },
  item: {
    alignItems: 'center',
    flex: 1,
    display: 'flex',
    flexDirection: 'row',
    width: '100%',
    margin: 'auto',
    gap: 8,
  },
  image: {
    width: '50%',
    height: '80%',
  },
  itemText: {
    fontSize: 14,
    color: '#8B98A5',
    width: '50%',
    fontWeight: '500',
    textAlign: 'right',

    fontFamily: 'Inter-SemiBold',
  },
});
