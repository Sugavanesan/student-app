import React, { useEffect, useState } from 'react';
import {
  View,
  Image,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
  Dimensions,
  StatusBar,
} from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MainStackParamList } from '../navigation/types';
import AppText from '../components/AppText';
import Colors from '../utils/Colors';
import { getStudentById, Student } from '../utils/db';
import { openInMaps } from '../utils/helpers';

type Props = NativeStackScreenProps<MainStackParamList, 'StudentDetail'>;

const { width } = Dimensions.get('window');

const InfoRow = ({ label, value }: { label: string; value: string }) => (
  <View style={styles.infoRow}>
    <AppText size={13} color={Colors.text} style={styles.infoLabel}>{label}</AppText>
    <AppText size={13} color={Colors.primary} style={styles.infoValue}>{value || '—'}</AppText>
  </View>
);

const SectionCard = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <View style={styles.sectionCard}>
    <View style={styles.sectionTitleRow}>
      <View style={styles.sectionLine} />
      <AppText size={13} color={Colors.text} style={styles.sectionTitle}>{title}</AppText>
      <View style={styles.sectionLine} />
    </View>
    {children}
  </View>
);

const StudentDetailScreen: React.FC<Props> = ({ navigation, route }) => {
  const [student, setStudent] = useState<Student | null>(null);

  useEffect(() => {
    getStudentById(route.params.studentId).then(setStudent);
  }, [route.params.studentId]);

  if (!student) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={Colors.accent} />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.accent} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Teal header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <AppText size={22} color={Colors.white}>←</AppText>
          </TouchableOpacity>
          <Image
            source={{ uri: `file://${student.photo}` }}
            style={styles.avatar}
          />
          <AppText bold size={22} color={Colors.white} style={styles.name}>
            {student.name}
          </AppText>
          <AppText size={14} color="rgba(255,255,255,0.8)">
            {student.class ? `${student.class} Standard "${student.section}" Section` : ''}
          </AppText>
          <AppText size={13} color="rgba(255,255,255,0.7)" style={{ marginTop: 2 }}>
            {student.schoolName}
          </AppText>
        </View>

        {/* Quick info chips */}
        <View style={styles.chipsRow}>
          {[
            { label: 'Gender', value: student.gender },
            { label: 'DOB', value: student.dob },
            { label: 'Blood', value: student.bloodGroup },
          ].map(chip => (
            <View key={chip.label} style={styles.chip}>
              <AppText bold size={13} color={Colors.primary}>{chip.label}</AppText>
              <AppText size={12} color={Colors.text}>{chip.value || '—'}</AppText>
            </View>
          ))}
        </View>

        <View style={styles.body}>
          {/* Parents Details */}
          <SectionCard title="Parents Details">
            <InfoRow label="Father's name" value={student.fatherName} />
            <InfoRow label="Mother's name" value={student.motherName} />
            <InfoRow label="Contact no." value={student.parentContact} />
            <InfoRow label="Emergency contact no." value={student.emergencyContact} />
          </SectionCard>

          {/* Residential Details */}
          <SectionCard title="Residential Details">
            <InfoRow label="Address 1" value={student.address1} />
            <InfoRow label="Address 2" value={student.address2} />
            <InfoRow label="City" value={student.city} />
            <InfoRow label="State" value={student.state} />
            <InfoRow label="Zip" value={student.zip} />
          </SectionCard>

          {/* Location Map */}
          <AppText bold size={14} color={Colors.primary} style={styles.locationTitle}>
            Location
          </AppText>
          <TouchableOpacity
            style={styles.mapWrap}
            onPress={() => openInMaps(student.latitude, student.longitude, student.name)}
            activeOpacity={0.9}>
            <MapView
              style={styles.map}
              region={{
                latitude: student.latitude,
                longitude: student.longitude,
                latitudeDelta: 0.01,
                longitudeDelta: 0.01,
              }}
              scrollEnabled={false}
              zoomEnabled={false}>
              <Marker coordinate={{ latitude: student.latitude, longitude: student.longitude }} />
            </MapView>
            <View style={styles.expandIcon}>
              <AppText size={16}>↗</AppText>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.white },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  header: {
    backgroundColor: Colors.accent,
    alignItems: 'center',
    paddingTop: 16,
    paddingBottom: 30,
    paddingHorizontal: 20,
  },
  backBtn: { position: 'absolute', top: 16, left: 16 },
  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 4,
    borderColor: Colors.white,
    marginBottom: 12,
    backgroundColor: Colors.card,
  },
  name: { marginBottom: 4 },
  chipsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginHorizontal: 16,
    marginTop: -20,
    marginBottom: 16,
  },
  chip: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 16,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    minWidth: (width - 64) / 3,
  },
  body: { paddingHorizontal: 16, paddingBottom: 30 },
  sectionCard: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionLine: { flex: 1, height: 1, backgroundColor: Colors.border },
  sectionTitle: { marginHorizontal: 8 },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  infoLabel: { flex: 1 },
  infoValue: { flex: 1, textAlign: 'right' },
  locationTitle: { marginBottom: 8 },
  mapWrap: {
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 16,
  },
  map: { width: '100%', height: 180 },
  expandIcon: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: Colors.white,
    borderRadius: 6,
    padding: 4,
  },
});

export default StudentDetailScreen;
