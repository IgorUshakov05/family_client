import { Image, StyleSheet, Text, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import TgIcon from './tg.icon';
import PlacePhoto from './placephoto';

const InviteInFamily = ({ i }: { i: number }) => {
  return (
    <>
      <LinearGradient
        colors={['#05267D', '#EB05E8']}
        start={{ x: 0.27, y: 0.13 }}
        end={{ x: 1, y: 1 }}
        style={[styles.row, styles.border]}
      >
        <View style={[styles.avatarWrapper, styles.shareFamily]}>
          <TgIcon />
        </View>
        <Text style={styles.value}>{i == 2 ? 300 : i == 1 ? 350 : 400}₽</Text>
      </LinearGradient>
    </>
  );
};

const PlaceholderPhoto = () => {
  return (
    <LinearGradient
      colors={['#7785DB', '#416AD2']}
      start={{ x: 0.5, y: 0 }}
      end={{ x: 0.5, y: 1 }}
      style={styles.placeholder}
    >
      <PlacePhoto />
    </LinearGradient>
  );
};

const UserTariff = ({
  users,
}: {
  users: { user_id: string; images?: string }[];
}) => {
  const TOTAL_SLOTS = 3;

  const slots = [
    ...users.slice(0, TOTAL_SLOTS),
    ...Array.from(
      { length: Math.max(0, TOTAL_SLOTS - users.length) },
      () => null,
    ),
  ];

  const getPrice = (i: number) => (i === 2 ? 300 : i === 1 ? 350 : 400);
  return (
    <View style={styles.container}>
      {slots.map((user, i) =>
        user ? (
          <View style={styles.row} key={i}>
            <Text style={styles.user_id} numberOfLines={1} ellipsizeMode="tail">
              {user.user_id}
            </Text>
            <View style={styles.avatarWrapper}>
              {user.images ? (
                <Image source={{ uri: user.images }} style={styles.avatar} />
              ) : (
                <PlaceholderPhoto />
              )}
            </View>
            <Text style={styles.value}>{getPrice(i)}₽</Text>
          </View>
        ) : (
          <InviteInFamily i={i} key={i} />
        ),
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    display: 'flex',
    flexDirection: 'row',
    marginTop: 10,
    width: '100%',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  user_id: {
    color: '#8A9799',
    fontWeight: 300,
    marginBottom: 5,
  },
  row: {
    flexDirection: 'column',
    position: 'relative',
    alignItems: 'center',
    width: '30%',
  },
  avatarWrapper: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: '100%',
    overflow: 'hidden',
    backgroundColor: '#2A2A3A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  border: {
    padding: 1,
    borderRadius: 999,
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  placeholder: {
    width: '100%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  value: {
    color: '#1441D7',
    position: 'absolute',
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 50,
    backgroundColor: 'white',
    bottom: -7,

    fontSize: 14,
    fontWeight: '600',
  },
  shareFamily: {
    backgroundColor: 'black',
  },
});
export default UserTariff;
