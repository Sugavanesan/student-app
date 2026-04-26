import React from 'react';
import {
  View,
  Image,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  StatusBar,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppText from '../components/AppText';
import Colors from '../utils/Colors';
import Images from '../utils/Images';
import { MainStackParamList } from '../navigation/types';

const { width } = Dimensions.get('window');

const HomeScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<MainStackParamList>>();

  const cards = [
    { label: 'Add\nStudent', icon: Images.addIcon, onPress: () => navigation.navigate('AddStudent', {}) },
    { label: 'View\nStudent', icon: Images.viewIcon, onPress: () => navigation.navigate('ViewStudents') },
    { label: 'Map\nView', icon: Images.mapIcon, onPress: () => navigation.navigate('MapView') },
  ];

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.accent} />

      {/* Teal header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Image source={Images.appGrid} style={styles.gridIcon} resizeMode="contain" />
          <TouchableOpacity onPress={() => navigation.navigate('Logout')}>
            <Image source={Images.oval} style={styles.oval} resizeMode="contain" />
          </TouchableOpacity>
        </View>
        <AppText size={15} color="rgba(255,255,255,0.75)" style={styles.welcome}>
          Welcome to
        </AppText>
        <AppText bold size={28} color={Colors.white} style={styles.appTitle}>
          Student Database App
        </AppText>

        {/* Feature cards row — overlapping the wave */}
        <View style={styles.cardsRow}>
          {cards.map((card, i) => (
            <TouchableOpacity
              key={i}
              style={styles.card}
              onPress={card.onPress}
              activeOpacity={0.85}>
              <View style={styles.cardIconCircle}>
                <Image source={card.icon} style={styles.cardIcon} resizeMode="contain" />
              </View>
              <AppText bold size={15} color={Colors.secondary} style={styles.cardLabel}>
                {card.label}
              </AppText>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* White body with illustration */}
      <View style={styles.body}>
        <Image
          source={Images.studentIllustration}
          style={styles.illustration}
          resizeMode="contain"
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.accent },
  header: {
    backgroundColor: Colors.accent,
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 80,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  gridIcon: { width: 40, height: 40 },
  oval: { width: 64, height: 64 },
  welcome: { marginBottom: 4 },
  appTitle: { marginBottom: 32 },
  cardsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: -70,
  },
  card: {
    width: (width - 64) / 3,
    backgroundColor: Colors.card,
    borderRadius: 20,
    paddingVertical: 20,
    alignItems: 'center',
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  cardIconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.secondary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  cardIcon: { width: 30, height: 30, tintColor: Colors.white },
  cardLabel: { textAlign: 'center', lineHeight: 20 },
  body: {
    flex: 1,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 80,
  },
  illustration: { width: width * 0.8, height: 280, opacity: 0.25 },
});

export default HomeScreen;
