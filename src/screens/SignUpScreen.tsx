import React, { useState } from 'react';
import {
  View,
  Image,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../navigation/types';
import AppText from '../components/AppText';
import Colors from '../utils/Colors';
import Images from '../utils/Images';
import { useAuth } from '../hooks/useAuth';
import { showAlert } from '../utils/helpers';

const { width } = Dimensions.get('window');

type Props = NativeStackScreenProps<AuthStackParamList, 'SignUp'>;

const SignUpScreen: React.FC<Props> = ({ navigation }) => {
  const [username, setUsername] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);
  const { signUp } = useAuth();

  const handleSignUp = async () => {
    if (password !== confirm) {
      showAlert('Error', 'Passwords do not match');
      return;
    }
    setLoading(true);
    const success = await signUp(username, phone, password);
    setLoading(false);
    if (success) {
      showAlert('Success', 'Account created! Please sign in.');
      navigation.navigate('SignIn');
    }
  };

  const UnderlineInput = ({
    placeholder,
    value,
    onChangeText,
    secure = false,
    keyboardType = 'default' as any,
  }: any) => (
    <View style={styles.inputWrap}>
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor={Colors.text}
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secure}
        autoCapitalize="none"
        keyboardType={keyboardType}
      />
      <View style={styles.underline} />
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView bounces={false} showsVerticalScrollIndicator={false}>
        {/* Teal header */}
        <View style={styles.header}>
          <Image
            source={Images.studentIllustration}
            style={styles.illustration}
            resizeMode="contain"
          />
        </View>

        <Image source={Images.intersection3} style={styles.wave} resizeMode="stretch" />

        {/* Form card */}
        <View style={styles.card}>
          <AppText bold size={24} color={Colors.secondary} style={styles.title}>
            SIGN UP
          </AppText>

          <UnderlineInput
            placeholder="User Name"
            value={username}
            onChangeText={setUsername}
          />
          <UnderlineInput
            placeholder="Phone no"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
          />
          <UnderlineInput
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            secure
          />
          <UnderlineInput
            placeholder="Confirm Password"
            value={confirm}
            onChangeText={setConfirm}
            secure
          />

          <TouchableOpacity
            style={styles.signupBtn}
            onPress={handleSignUp}
            disabled={loading}
            activeOpacity={0.85}>
            <AppText bold size={16} color={Colors.white} style={styles.btnText}>
              {loading ? 'CREATING...' : 'SIGN UP'}
            </AppText>
          </TouchableOpacity>
        </View>

        <View style={styles.signinRow}>
          <AppText size={13} color={Colors.text}>Already have an account? </AppText>
          <TouchableOpacity onPress={() => navigation.navigate('SignIn')}>
            <AppText bold size={13} color={Colors.accent}>SignIn</AppText>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.white },
  header: {
    backgroundColor: Colors.accent,
    height: 280,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  illustration: { width: width * 0.75, height: 250 },
  wave: { width, height: 60, marginTop: -2 },
  card: {
    marginHorizontal: 20,
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: 24,
    marginTop: -20,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  title: { marginBottom: 20 },
  inputWrap: { marginBottom: 18 },
  input: {
    fontSize: 15,
    color: Colors.primary,
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  underline: { height: 1.5, backgroundColor: Colors.accent, marginTop: 2 },
  signupBtn: {
    backgroundColor: Colors.secondary,
    borderRadius: 30,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  btnText: { letterSpacing: 1.5 },
  signinRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 28,
  },
});

export default SignUpScreen;
