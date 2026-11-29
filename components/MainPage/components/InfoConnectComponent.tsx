import { StyleSheet, Text, View } from 'react-native';

type Props = {
  time?: string;
  country?: string;
  speed?: string;
};
const InfoConnectComponent = ({ time, country, speed }: Props) => {
  return (
    <View style={styles.container}>
      <View style={styles.item}>
        <Text style={styles.value}>{time || '-'}</Text>
        <Text style={styles.label}>Длительность</Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.item}>
        <Text style={styles.value} numberOfLines={1}>
          {country || '-'}
        </Text>
        <Text style={styles.label}>Страна</Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.item}>
        <Text style={styles.value}>{speed || '-'}</Text>
        <Text style={styles.label}>мб/с</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    display: 'flex',
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  item: {
    width: 'auto',
  },
  label: {
    color: '#8A9799',
    fontFamily: 'Inter_18pt-ExtraLight',
    fontWeight: 100,
    fontSize: 13,
  },
  value: {
    fontFamily: 'Inter_18pt-Bold',

    fontWeight: 600,
    color: '#1E4ECE',
    fontSize: 14,
    letterSpacing: 0,
  },
  unit: {},
  divider: {},
});

export default InfoConnectComponent;
