import React, { useState } from 'react';
import {
  View,
  TextInput,
  TextInputProps,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import Colors from '../utils/Colors';
import AppText from './AppText';

interface AppTextInputProps extends TextInputProps {
  label?: string;
  error?: string;
  secureToggle?: boolean;
  leftIcon?: React.ReactNode;
}

const AppTextInput: React.FC<AppTextInputProps> = ({
  label,
  error,
  secureToggle = false,
  leftIcon,
  style,
  ...rest
}) => {
  const [secure, setSecure] = useState(secureToggle);

  return (
    <View style={styles.wrapper}>
      {label ? (
        <AppText size={12} color={Colors.accent} style={styles.label}>
          {label}
        </AppText>
      ) : null}
      <View style={[styles.inputRow, error ? styles.inputError : null]}>
        {leftIcon ? <View style={styles.icon}>{leftIcon}</View> : null}
        <TextInput
          style={[styles.input, style]}
          placeholderTextColor={Colors.placeholder}
          secureTextEntry={secure}
          {...rest}
        />
        {secureToggle ? (
          <TouchableOpacity onPress={() => setSecure(p => !p)} style={styles.icon}>
            <AppText size={12} color={Colors.text}>
              {secure ? 'Show' : 'Hide'}
            </AppText>
          </TouchableOpacity>
        ) : null}
      </View>
      {error ? (
        <AppText size={11} color={Colors.error} style={styles.errorText}>
          {error}
        </AppText>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: { marginBottom: 14 },
  label: { marginBottom: 4, marginLeft: 2 },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderRadius: 10,
    backgroundColor: Colors.white,
    paddingHorizontal: 12,
  },
  inputError: { borderColor: Colors.error },
  input: {
    flex: 1,
    height: 48,
    color: Colors.primary,
    fontSize: 14,
  },
  icon: { paddingHorizontal: 4 },
  errorText: { marginTop: 3, marginLeft: 2 },
});

export default AppTextInput;
