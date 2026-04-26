import React from 'react';
import { Text, TextStyle, StyleSheet, TextProps } from 'react-native';
import Colors from '../utils/Colors';

interface AppTextProps extends TextProps {
  style?: TextStyle | TextStyle[];
  bold?: boolean;
  size?: number;
  color?: string;
}

const AppText: React.FC<AppTextProps> = ({
  children,
  style,
  bold = false,
  size = 14,
  color = Colors.primary,
  ...rest
}) => (
  <Text
    style={[
      styles.base,
      { fontSize: size, color, fontWeight: bold ? '700' : '400' },
      style,
    ]}
    {...rest}>
    {children}
  </Text>
);

const styles = StyleSheet.create({
  base: {
    fontFamily: 'System',
    letterSpacing: 0.2,
  },
});

export default AppText;
