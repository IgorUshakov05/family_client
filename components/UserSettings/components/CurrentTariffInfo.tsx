import { StyleSheet, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import UserTariff from './UsersTariff';

const CurrentTariffInfo = () => {
  return (
    <View style={styles.card}>
      {/* Заголовок */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Текущий тариф</Text>
        <Text style={styles.headerStar}>
          <Svg width={20} height={21} viewBox="0 0 20 21" fill="none">
            <Path
              d="M7.63668 21L8.0776 13.9453L2.36332 17.901L0 13.599L6.1552 10.5L0 7.40104L2.36332 3.09896L8.0776 7.05469L7.63668 0H12.381L11.9224 7.05469L17.6367 3.09896L20 7.40104L13.8624 10.5L20 13.599L17.6367 17.901L11.9224 13.9453L12.381 21H7.63668Z"
              fill="#1E4ECE"
            />
          </Svg>
        </Text>
      </View>

      {/* Плашка скидки */}
      <Text style={styles.discount}>
        Действует скидка <Text style={styles.discountValue}>20%</Text>
      </Text>
      <UserTariff
        users={[
          { user_id: '@broken', images: 'https://nonexistent.example/img.jpg' },
        ]}
      />
      {/* Нижняя строка: дата + цена */}
      <View style={styles.footer}>
        <View>
          <Text style={styles.footerLabel}>Следующая оплата</Text>
          <Text style={styles.footerDate}>1 декабря</Text>
        </View>

        <View style={styles.priceBadge}>
          <Text style={styles.priceText}>350₽/ мес</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    width: '100%',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    gap: 12,
    borderColor: 'rgba(30, 78, 206)',
    overflow: 'hidden',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
    color: '#fff',
    fontFamily: 'Inter_18pt-SemiBold',
    fontWeight: '500',
    flexShrink: 1,
    fontSize: 35,
    lineHeight: 38,
    textAlign: 'left',
  },
  headerStar: {
    color: '#FFFFFFA6',
    fontSize: 18,
    fontWeight: '700',
  },

  // --- скидка ---
  discount: {
    color: '#8A9799',
    fontSize: 15,
    fontFamily: 'Inter_24pt-Thin',
    lineHeight: 20,
  },
  discountValue: {
    color: 'white',
    fontWeight: '500',
    marginLeft: 200,
  },

  // --- нижняя строка ---
  footer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  footerLabel: {
    color: '#FFFFFFA6',
    fontSize: 14,
  },
  footerDate: {
    color: '#FFFFFFA6',
    fontSize: 14,
  },
  priceBadge: {
    borderRadius: 50,
  },
  priceText: {
    color: 'white',
    fontSize: 35,
    lineHeight: 30,
    fontWeight: '500',
  },
});

export default CurrentTariffInfo;
