import {
  Image,
  ImageSourcePropType,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import ButtonComponent from '../../ui/button';
import LinearGradient from 'react-native-linear-gradient';
type PropsButton = {
  text: string;
  cb: () => void;
  textStyle?: StyleProp<TextStyle>;
  buttonStyle?: StyleProp<ViewStyle>;
};
const LeaveAndAdd = ({
  setting,
  text,
  pic,
}: {
  setting: PropsButton;
  pic: ImageSourcePropType;
  text: string;
}) => {
  return (
    <LinearGradient
      colors={['#05267D', '#000000']}
      start={{ x: 0, y: 0.67 }}
      end={{ x: 0.46, y: 1 }}
      style={styles.containerManage}
    >
      <View style={styles.containerManage}>
        <View style={styles.textPic}>
          <View style={styles.imageContainer}>
            <Image source={pic} style={styles.image} resizeMode="cover" />
          </View>
          <Text style={styles.text}>{text}</Text>
        </View>
        <ButtonComponent {...setting} />
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  containerManage: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    height: 'fit-content',

    borderRadius: 20,
  },
  imageContainer: {
    width: '50%',
    height: '100%',
    position: 'relative',
  },
  textPic: {
    width: '50%',
    display: 'flex',
    height: '120%',
    alignItems: 'center',
    position: 'relative',
    flexDirection: 'row',
  },
  text: {
    color: 'white',
    width: '50%',
    fontSize: 12,
  },
  image: {
    position: 'absolute',
    bottom: 0,
    top: '-50%',
    left: -10,
    height: '100%',
    width: '100%',
    margin: 'auto',
  },
});
export default LeaveAndAdd;
