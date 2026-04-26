import React from 'react';
import {
  View,
  Image,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../navigation/types';
import AppText from '../components/AppText';
import Colors from '../utils/Colors';
import Images from '../utils/Images';
import { getDB } from '../utils/db';

const { width } = Dimensions.get('window');

type Props = NativeStackScreenProps<AuthStackParamList, 'Splash'>;

const SplashScreen: React.FC<Props> = ({ navigation }) => {
  React.useEffect(() => {
    getDB().catch(() => {});
  }, []);

  return (
    <View style={styles.container}>
      {/* Teal header section */}
      <View style={styles.header}>
        <Image source={Images.studentIllustration} style={styles.illustration} resizeMode="contain" />
      </View>

      {/* White wave divider */}
      <Image source={Images.intersection3} style={styles.wave} resizeMode="stretch" />

      {/* White content section */}
      <View style={styles.content}>
        <AppText bold size={42} color={Colors.primary} style={styles.title}>
          {'Student\nApp...'}
        </AppText>

        <TouchableOpacity
          style={styles.loginBtn}
          onPress={() => navigation.navigate('SignIn')}
          activeOpacity={0.85}>
          <AppText bold size={16} color={Colors.white} style={styles.btnText}>
            LOG IN
          </AppText>
        </TouchableOpacity>

        <View style={styles.signupRow}>
          <AppText size={13} color={Colors.text}>Don't have an account? </AppText>
          <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
            <AppText bold size={13} color={Colors.accent}>SignUp</AppText>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.white },
  header: {
    backgroundColor: Colors.accent,
    height: '52%',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  illustration: {
    width: width * 0.85,
    height: '90%',
  },
  wave: {
    width,
    height: 60,
    marginTop: -2,
  },
  content: {
    flex: 1,
    paddingHorizontal: 30,
    paddingTop: 10,
    backgroundColor: Colors.white,
  },
  title: { lineHeight: 52, marginBottom: 36 },
  loginBtn: {
    backgroundColor: Colors.secondary,
    borderRadius: 30,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  btnText: { letterSpacing: 1.5 },
  signupRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default SplashScreen;
