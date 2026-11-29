import { Pressable, StyleSheet, Text } from 'react-native';
import type { ReactNode } from 'react';

type Props = {
  text?: string;
  icon?: ReactNode;
  cb?: () => void;
  accessibilityLabel?: string;
  isActive?: boolean;
};

const ButtonMenu = ({
  text,
  icon,
  cb,
  accessibilityLabel,
  isActive = false,
}: Props) => {
  return (
    <Pressable
      style={[
        styles.iconButton,
        isActive && text !== 'Старт' && styles.buttonActive,
      ]}
      onPress={cb}
      hitSlop={8}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? text}
      accessibilityState={{ selected: isActive }}
    >
      {icon}
      {text && (
        <Text style={[styles.startText]}>{isActive ? 'Стоп' : 'Старт'}</Text>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  iconButton: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
    borderRadius: 18,
    minWidth: 44,
  },
  buttonActive: {
    backgroundColor: '#1E4ECE',
  },
  startText: {
    color: '#8194CF',
    fontFamily: 'Inter_18pt-Medium',
    fontSize: 16,
    lineHeight: 20,
  },
  startTextActive: {
    color: '#EDF1FF',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 2,
    overflow: 'hidden',
  },
});

export default ButtonMenu;
