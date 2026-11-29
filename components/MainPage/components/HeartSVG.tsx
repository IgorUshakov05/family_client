import Svg, { Path } from 'react-native-svg';

type Props = {
  size?: number;
  color?: string;
};

const HeartSVG = ({ size = 18, color = '#8A9799' }: Props) => (
  <Svg width={size} height={size * (15 / 18)} viewBox="0 0 18 15" fill="none">
    <Path
      d="M8.45209 3.06559L6.78111 1.33273C5.23407 -0.271614 2.66579 -0.275796 1.11352 1.32351C-0.369638 2.85161 -0.371419 5.2813 1.1095 6.81158L8.45209 14.3989L16.1201 6.85262C17.6873 5.31028 17.7162 2.79224 16.1847 1.21438C14.667 -0.349374 12.1769 -0.410886 10.5838 1.07602L8.45209 3.06559Z"
      fill={color}
    />
  </Svg>
);

export default HeartSVG;