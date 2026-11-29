import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import { ReactNode } from 'react';

type Props = {
  visible: boolean;
  onClose: () => void;
  children: ReactNode;
  /** Закрывать по тапу на фон (по умолчанию true) */
  closeOnBackdrop?: boolean;
  /** Дополнительный стиль для карточки */
  contentStyle?: ViewStyle;
};

const ModalWindow = ({
  visible,
  onClose,
  children,
  closeOnBackdrop = true,
  contentStyle,
}: Props) => {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      presentationStyle="overFullScreen"
      onRequestClose={onClose}
    >
      <Pressable
        style={styles.backdrop}
        onPress={closeOnBackdrop ? onClose : undefined}
      >
        {/* Карточка — View, чтобы тап по ней не всплывал до backdrop */}
        <View style={[styles.content, contentStyle]}>{children}</View>

        {/* Кнопка "Отмена" — отдельный Pressable, 
            onPress срабатывает только на ней, 
            всплытие гасим через onStartShouldSetResponder */}
        <Pressable
          style={styles.buttonCancel}
          onPress={onClose}
          onStartShouldSetResponder={() => true}
        >
          <Text style={styles.buttonCancelText}>Отмена</Text>
        </Pressable>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  content: {
    width: '100%',
    backgroundColor: 'black', // было red — заглушка
    borderRadius: 20,
    paddingVertical: 20,
    paddingHorizontal:10
  },
  buttonCancel: {
    backgroundColor: '#172124',
    width: '100%',
    marginTop: 15,
    borderRadius: 25,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonCancelText: {
    color: '#8194CF',
    fontSize: 14,
    textAlign: 'center',
    fontFamily: 'Inter_18pt-Regular',
  },
});

export default ModalWindow;
