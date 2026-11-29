import Svg, { Circle, Path, Defs, RadialGradient, LinearGradient, Stop, SvgProps } from 'react-native-svg';

type PlacePhotoProps = SvgProps & {
  size?: number;
};

const PlacePhoto = ({ size = 35, ...props }: PlacePhotoProps) => {
  return (
    <Svg
      width={size}
      height={(size * 29) / 31}
      viewBox="0 0 31 29"
      fill="none"
      {...props}
    >
      <Defs>
        <RadialGradient
          id="paint0_radial_197_254"
          cx="0"
          cy="0"
          r="1"
          gradientTransform="matrix(-2.30577 23.3506 -22.3258 -2.25036 17.3717 4.38563)"
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#0004D9" />
          <Stop offset="0.520574" stopColor="#0D0F6C" />
          <Stop offset="1" stopColor="#000273" />
        </RadialGradient>

        <LinearGradient
          id="paint1_linear_197_254"
          x1="24.544"
          y1="2.86671"
          x2="4.2301"
          y2="25.2237"
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#D4D5FF" />
          <Stop offset="0.352414" stopColor="#1D077D" />
          <Stop offset="0.779536" stopColor="#A385FF" />
          <Stop offset="1" stopColor="#1A00FF" />
        </LinearGradient>
      </Defs>

      <Circle
        cx="15.0659"
        cy="14.6703"
        r="13.635"
        fill="url(#paint0_radial_197_254)"
        stroke="url(#paint1_linear_197_254)"
        strokeWidth={1.13821}
      />

      <Path
        d="M26.0604 9.57147L27.1694 12.9846H30.7582L27.8548 15.0941L28.9638 18.5072L26.0604 16.3978L23.157 18.5072L24.266 15.0941L21.3626 12.9846H24.9514L26.0604 9.57147Z"
        fill="white"
      />
      <Path
        d="M14.9066 9.57147L16.0156 12.9846H19.6044L16.701 15.0941L17.81 18.5072L14.9066 16.3978L12.0032 18.5072L13.1122 15.0941L10.2088 12.9846H13.7976L14.9066 9.57147Z"
        fill="white"
      />
    </Svg>
  );
};

export default PlacePhoto;