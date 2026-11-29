import { Linking, Pressable, StyleSheet, View } from 'react-native';
import { IconName } from '../../Auth/components/picMedia/tenchat';
import Icon from '../../Auth/components/picMedia/tenchat';

type LinkItem = {
  id: string;
  icon: IconName;
  url: string;
  label: string;
};
const LINKS: LinkItem[] = [
  { id: 'vk', icon: 'vk', url: 'https://vk.com/your_group', label: 'VK' },
  {
    id: 'telegram',
    icon: 'telegram',
    url: 'https://t.me/your_channel',
    label: 'Telegram',
  },
  {
    id: 'twitter',
    icon: 'twitter',
    url: 'https://twitter.com/your',
    label: 'Twitter',
  },
  { id: 'vpn', icon: 'vpn', url: 'https://example.com/vpn', label: 'VPN' },
];
const SocialButtons = () => {
  const handlePress = (url: string) => {
    Linking.openURL(url).catch(err => {
      console.warn('Не удалось открыть ссылку:', url, err);
    });
  };

  return (
    <View style={styles.container}>
      {LINKS.map(l => (
        <Pressable
          key={l.id}
          onPress={() => handlePress(l.url)}
          style={({ pressed }) => [styles.button, pressed && styles.pressed]}
          accessibilityRole="link"
          accessibilityLabel={l.label}
        >
          <Icon name={l.icon} size={18} color="white" />
        </Pressable>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    flexDirection: 'row',
    gap: 9,
  },
  button: {
    flex: 1, // 4 кнопки делят ширину поровну
    borderRadius: 16,
    backgroundColor: '#05267D',
    borderWidth: 1,
    borderColor: '#05267D',
    alignItems: 'center',
    paddingVertical: 12,
    justifyContent: 'center',
  },
  buttonPressed: {
    opacity: 0.7,
  },
  iconWrapper: {
    width: 28,
    height: 28,
  },
  icon: {
    width: '100%',
    height: '100%',
  },
});

export default SocialButtons;
