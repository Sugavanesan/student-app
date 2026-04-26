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

const { width } = Dimensions.get('window');

type Props = NativeStackScreenProps<AuthStackParamList, 'SignIn'>;

const SignInScreen: React.FC<Props> = ({ navigation }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { signIn } = useAuth();

  const handleSignIn = async () => {
    setLoading(true);
    await signIn(username, password);
    setLoading(false);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView bounces={false} showsVerticalScrollIndicator={false}>
        {/* Teal header with illustration */}
        <View style={styles.header}>
          <Image
            source={Images.studentIllustration}
            style={styles.illustration}
            resizeMode="contain"
          />
        </View>

        {/* Wave */}
        <Image source={Images.intersection3} style={styles.wave} resizeMode="stretch" />

        {/* Form card */}
        <View style={styles.card}>
          <AppText bold size={24} color={Colors.secondary} style={styles.title}>
            SIGN IN
          </AppText>

          {/* Username */}
          <View style={styles.inputWrap}>
            <TextInput
              style={styles.input}
              placeholder="User Name"
              placeholderTextColor={Colors.text}
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
            />
            <View style={styles.underline} />
          </View>

          {/* Password */}
          <View style={styles.inputWrap}>
            <TextInput
              style={styles.input}
              placeholder="Password"
              placeholderTextColor={Colors.text}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
            <View style={styles.underline} />
          </View>

          <TouchableOpacity style={styles.forgotWrap}>
            <AppText size={13} color={Colors.accent} style={styles.forgot}>
              Forget Password ?
            </AppText>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.loginBtn}
            onPress={handleSignIn}
            disabled={loading}
            activeOpacity={0.85}>
            <AppText bold size={16} color={Colors.white} style={styles.btnText}>
              {loading ? 'SIGNING IN...' : 'LOG IN'}
            </AppText>
          </TouchableOpacity>
        </View>

        {/* Sign up link */}
        <View style={styles.signupRow}>
          <AppText size={13} color={Colors.text}>Don't have an account? </AppText>
          <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
            <AppText bold size={13} color={Colors.accent}>SignUp</AppText>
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
    height: 320,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  illustration: { width: width * 0.75, height: 280 },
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
  title: { marginBottom: 24 },
  inputWrap: { marginBottom: 20 },
  input: {
    fontSize: 15,
    color: Colors.primary,
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  underline: {
    height: 1.5,
    backgroundColor: Colors.accent,
    marginTop: 2,
  },
  forgotWrap: { alignItems: 'flex-end', marginBottom: 24 },
  forgot: { textDecorationLine: 'underline' },
  loginBtn: {
    backgroundColor: Colors.secondary,
    borderRadius: 30,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnText: { letterSpacing: 1.5 },
  signupRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 28,
  },
});

export default SignInScreen;
