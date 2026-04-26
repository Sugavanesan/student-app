import React from 'react';
import { View, StyleSheet, TouchableOpacity, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import AppText from '../components/AppText';
import Colors from '../utils/Colors';
import { useAuth } from '../hooks/useAuth';

const LogoutScreen: React.FC = () => {
  const { user, logout } = useAuth();
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.accent} />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <AppText size={22} color={Colors.white}>←</AppText>
        </TouchableOpacity>
        <AppText bold size={18} color={Colors.white}>Account</AppText>
        <View style={{ width: 22 }} />
      </View>

      <View style={styles.container}>
        <View style={styles.card}>
          <View style={styles.avatarCircle}>
            <AppText size={48}>👤</AppText>
          </View>
          <AppText bold size={22} color={Colors.primary} style={styles.name}>
            {user?.username ?? 'User'}
          </AppText>
          {user?.phone ? (
            <AppText size={14} color={Colors.text}>{user.phone}</AppText>
          ) : null}
        </View>

        <TouchableOpacity style={styles.logoutBtn} onPress={logout} activeOpacity={0.85}>
          <AppText bold size={16} color={Colors.white} style={{ letterSpacing: 1.5 }}>
            LOGOUT
          </AppText>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.white },
  header: {
    backgroundColor: Colors.accent,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 30,
  },
  card: {
    backgroundColor: Colors.card,
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    width: '100%',
    marginBottom: 30,
  },
  avatarCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  name: { marginBottom: 4 },
  logoutBtn: {
    backgroundColor: Colors.secondary,
    borderRadius: 30,
    height: 56,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default LogoutScreen;
