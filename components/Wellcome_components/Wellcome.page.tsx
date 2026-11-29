import { useEffect, useRef, useState } from 'react';
import { Animated, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import FirstStage from './components/fifrst_stage';
import TwoStage from './components/two_stage';
import ThreeStage from './components/three_stage';
import ButtonComponent from '../ui/button';
import BackgroudGradient from './components/backgroud';
import WrapperComponent from '../Wrapper';
import { RootStackParamList } from '../../navigation/types';

const STAGES = [FirstStage, TwoStage, ThreeStage];

export default function WellcomePage() {
  const [stage, setStage] = useState(0);
  const opacity = useRef(new Animated.Value(1)).current;

  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  useEffect(() => {
    opacity.setValue(0);
    const anim = Animated.timing(opacity, {
      toValue: 1,
      duration: 550,
      useNativeDriver: true,
    });
    anim.start();
    return () => anim.stop();
  }, [stage, opacity]);

  const handleContinue = () => {
    if (stage + 1 >= STAGES.length) {
      navigation.navigate('Start');
      return;
    }
    setStage(stage + 1);
  };

  const Current = STAGES[stage] ?? FirstStage;

  return (
    <WrapperComponent>
      <BackgroudGradient />

      <Animated.View style={[styles.stage, { opacity }]}>
        <Current />
      </Animated.View>

      <ButtonComponent
        text="Продолжить"
        cb={handleContinue} 
        buttonStyle={{ backgroundColor: '#172124' }}
        textStyle={{ color: '#8194CF' }}
      />
    </WrapperComponent>
  );
}

const styles = StyleSheet.create({
  stage: { flex: 1 },
});
