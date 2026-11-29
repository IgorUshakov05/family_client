import { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
import Svg, { Path } from 'react-native-svg';

// ---------- типы ----------

export const ConnectType = {
  worked: 'worked',
  common: 'common',
  error: 'error',
} as const;

export type ConnectType = (typeof ConnectType)[keyof typeof ConnectType];

type WaveConfig = {
  height: number;
  amplitude: number;
  waves: number;
  color: string;
};

type WaveParams = Record<ConnectType, WaveConfig>;

const WAVE_PARAMS: WaveParams = {
  [ConnectType.common]: { height: 40, amplitude: 0, waves: 0, color: 'white' },
  [ConnectType.error]: { height: 30, amplitude: 0, waves: 0, color: 'red' },
  [ConnectType.worked]: { height: 50, amplitude: 20, waves: 10, color: '#1E4ECE' },
};

type Props = {
  connectType?: ConnectType;
};

// ---------- компонент ----------

export function Stripe({ connectType = ConnectType.common }: Props) {
  const { width } = useWindowDimensions();
  const lineWidth = width * 1.5;

  const params = WAVE_PARAMS[connectType];
  const { height, amplitude, waves, color } = params;

  const midY = height / 2;
  const count = 25;

  const [phase, setPhase] = useState(0);
  const t = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // если волны нет — не крутим анимацию
    if (amplitude === 0 || waves === 0) return;

    const loop = Animated.loop(
      Animated.timing(t, {
        toValue: 1,
        duration: 2000,
        easing: Easing.linear,
        useNativeDriver: false,
      }),
    );
    loop.start();

    const id = t.addListener(({ value }) => setPhase(value));
    return () => {
      loop.stop();
      t.removeListener(id);
    };
  }, [t, amplitude, waves]);

  // при смене типа — сбрасываем фазу, чтобы не «дёргалось»
  useEffect(() => {
    setPhase(0);
  }, [connectType]);

  const d = buildWaveD({
    x0: 0,
    x1: lineWidth,
    midY,
    amplitude,
    phase,
    waves,
    count,
  });

  return (
    <View style={styles.lineContainer}>
      <Svg width={lineWidth} height={height}>
        <Path
          d={d}
          stroke={color}
          strokeWidth={1}
          fill="transparent"
          opacity={0.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Svg>
    </View>
  );
}

// ---------- helpers ----------

type BuildArgs = {
  x0: number;
  x1: number;
  midY: number;
  amplitude: number;
  phase: number;
  waves: number;
  count: number;
};

function buildWaveD({
  x0,
  x1,
  midY,
  amplitude,
  phase,
  waves,
  count,
}: BuildArgs): string {
  const len = x1 - x0;
  const pts: { x: number; y: number }[] = [];

  for (let i = 0; i <= count; i++) {
    const t = i / count;
    pts.push({
      x: x0 + len * t,
      y: midY + amplitude * Math.sin(2 * Math.PI * (waves * t + phase)),
    });
  }

  if (pts.length < 2) return '';

  let d = `M ${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)}`;

  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;

    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;

    d += ` C ${c1x.toFixed(2)} ${c1y.toFixed(2)}, ${c2x.toFixed(
      2,
    )} ${c2y.toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
  }

  return d;
}

const styles = StyleSheet.create({
  lineContainer: {
    width: '150%',
    marginLeft: -20,
    position: 'relative',
    overflow: 'hidden',
  },
});