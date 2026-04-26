import React, { useState, useEffect } from 'react';
import {
  View,
  Image,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Platform,
  ScrollView,
  TextInput,
  Dimensions,
} from 'react-native';
import { launchCamera } from 'react-native-image-picker';
import { request, PERMISSIONS, RESULTS } from 'react-native-permissions';
import MapView, { Marker } from 'react-native-maps';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MainStackParamList } from '../navigation/types';
import AppText from '../components/AppText';
import Colors from '../utils/Colors';
import Images from '../utils/Images';
import { insertStudent } from '../utils/db';
import { showAlert } from '../utils/helpers';

type Props = NativeStackScreenProps<MainStackParamList, 'AddStudent'>;

const { width } = Dimensions.get('window');

const CLASSES = ['1','2','3','4','5','6','7','8','9','10','11','12'];
const SECTIONS = ['A','B','C','D','E'];

const OutlinedInput = ({
  label,
  value,
  onChangeText,
  placeholder = '',
  secure = false,
  keyboardType = 'default' as any,
  multiline = false,
}: any) => (
  <View style={inputStyles.wrap}>
    <AppText size={11} color={Colors.accent} style={inputStyles.label}>{label}</AppText>
    <TextInput
      style={[inputStyles.input, multiline && { height: 60 }]}
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      placeholderTextColor={Colors.placeholder}
      secureTextEntry={secure}
      keyboardType={keyboardType}
      multiline={multiline}
    />
  </View>
);

const inputStyles = StyleSheet.create({
  wrap: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingTop: 6,
    paddingBottom: 4,
    marginBottom: 12,
  },
  label: { marginBottom: 2 },
  input: { fontSize: 14, color: Colors.primary, paddingVertical: 4 },
});

const AddStudentScreen: React.FC<Props> = ({ navigation, route }) => {
  const [photo, setPhoto] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [studentClass, setStudentClass] = useState('6');
  const [section, setSection] = useState('A');
  const [schoolName, setSchoolName] = useState('');
  const [gender, setGender] = useState<'Male' | 'Female'>('Male');
  const [dob, setDob] = useState('');
  const [bloodGroup, setBloodGroup] = useState('');
  const [fatherName, setFatherName] = useState('');
  const [motherName, setMotherName] = useState('');
  const [parentContact, setParentContact] = useState('');
  const [address1, setAddress1] = useState('');
  const [address2, setAddress2] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [zip, setZip] = useState('');
  const [emergencyContact, setEmergencyContact] = useState('');
  const [location, setLocation] = useState<{ latitude: number; longitude: number } | null>(null);
  const [locationLabel, setLocationLabel] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (route.params?.pickedLocation) {
      setLocation(route.params.pickedLocation);
      if (route.params.locationLabel) {
        setLocationLabel(route.params.locationLabel);
      }
    }
  }, [route.params?.pickedLocation, route.params?.locationLabel]);

  const handleCamera = async () => {
    const permission = Platform.OS === 'ios' ? PERMISSIONS.IOS.CAMERA : PERMISSIONS.ANDROID.CAMERA;
    const result = await request(permission);
    if (result !== RESULTS.GRANTED) {
      showAlert('Permission Denied', 'Camera permission is required');
      return;
    }
    launchCamera({ mediaType: 'photo', quality: 0.7, saveToPhotos: false }, response => {
      if (response.didCancel || response.errorCode) return;
      const asset = response.assets?.[0];
      if (asset?.uri) setPhoto(asset.uri.replace('file://', ''));
    });
  };

  const handleSubmit = async () => {
    if (!name.trim()) { showAlert('Required', 'Please enter student name'); return; }
    if (!photo) { showAlert('Required', 'Please capture a photo'); return; }
    if (!location) { showAlert('Required', 'Please select a location'); return; }

    setLoading(true);
    try {
      await insertStudent({
        name: name.trim(), photo,
        class: studentClass, section, schoolName: schoolName.trim(),
        gender, dob, bloodGroup, fatherName, motherName,
        parentContact, emergencyContact,
        address1, address2, city, state, zip,
        latitude: location.latitude, longitude: location.longitude,
        locationLabel,
      });
      Alert.alert('Success', 'Student added successfully!', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    } catch (e: any) {
      showAlert('Error', e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.content}>

        {/* Photo */}
        <TouchableOpacity style={styles.photoWrap} onPress={handleCamera} activeOpacity={0.8}>
          <View style={styles.photoCircle}>
            {photo ? (
              <Image source={{ uri: `file://${photo}` }} style={styles.photoImg} />
            ) : (
              <Image source={Images.multimedia} style={styles.photoPlaceholder} resizeMode="contain" />
            )}
          </View>
          <View style={styles.cameraIcon}>
            <AppText size={16}>📷</AppText>
          </View>
        </TouchableOpacity>

        {/* Name */}
        <OutlinedInput label="Name" value={name} onChangeText={setName} />

        {/* Class + Section row */}
        <View style={styles.row}>
          <View style={[styles.rowItem, { flex: 1, marginRight: 8 }]}>
            <View style={inputStyles.wrap}>
              <AppText size={11} color={Colors.accent} style={inputStyles.label}>Class</AppText>
              <View style={styles.dropdownRow}>
                <AppText size={14} color={Colors.primary}>{studentClass}</AppText>
                <Image source={Images.arrowRight} style={styles.dropIcon} resizeMode="contain" />
              </View>
              {/* Simple class picker */}
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.pickerScroll}>
                {CLASSES.map(c => (
                  <TouchableOpacity key={c} onPress={() => setStudentClass(c)} style={[styles.pickerItem, studentClass === c && styles.pickerItemActive]}>
                    <AppText size={12} color={studentClass === c ? Colors.white : Colors.primary}>{c}</AppText>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          </View>
          <View style={[styles.rowItem, { flex: 1 }]}>
            <View style={inputStyles.wrap}>
              <AppText size={11} color={Colors.accent} style={inputStyles.label}>Section</AppText>
              <View style={styles.dropdownRow}>
                <AppText size={14} color={Colors.primary}>{section}</AppText>
                <Image source={Images.arrowRight} style={styles.dropIcon} resizeMode="contain" />
              </View>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.pickerScroll}>
                {SECTIONS.map(s => (
                  <TouchableOpacity key={s} onPress={() => setSection(s)} style={[styles.pickerItem, section === s && styles.pickerItemActive]}>
                    <AppText size={12} color={section === s ? Colors.white : Colors.primary}>{s}</AppText>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          </View>
        </View>

        <OutlinedInput label="School name" value={schoolName} onChangeText={setSchoolName} />

        {/* Gender */}
        <View style={styles.genderRow}>
          <AppText size={14} color={Colors.primary} bold style={{ marginRight: 16 }}>Gender :</AppText>
          {(['Male', 'Female'] as const).map(g => (
            <TouchableOpacity key={g} style={styles.radioItem} onPress={() => setGender(g)}>
              <Image
                source={gender === g ? Images.radioOn : Images.radioOff}
                style={styles.radioImg}
                resizeMode="contain"
              />
              <AppText size={14} color={Colors.primary} style={{ marginLeft: 6 }}>{g}</AppText>
            </TouchableOpacity>
          ))}
        </View>

        {/* DOB */}
        <View style={inputStyles.wrap}>
          <AppText size={11} color={Colors.accent} style={inputStyles.label}>DOB</AppText>
          <View style={styles.dobRow}>
            <TextInput
              style={[inputStyles.input, { flex: 1 }]}
              value={dob}
              onChangeText={setDob}
              placeholder="DD/MM/YYYY"
              placeholderTextColor={Colors.placeholder}
              keyboardType="numeric"
            />
            <Image source={Images.calendar} style={styles.calIcon} resizeMode="contain" />
          </View>
        </View>

        <OutlinedInput label="Blood Group" value={bloodGroup} onChangeText={setBloodGroup} />
        <OutlinedInput label="Father's name" value={fatherName} onChangeText={setFatherName} />
        <OutlinedInput label="Mother's name" value={motherName} onChangeText={setMotherName} />
        <OutlinedInput label="Parent's contact no" value={parentContact} onChangeText={setParentContact} keyboardType="phone-pad" />
        <OutlinedInput label="Address 1" value={address1} onChangeText={setAddress1} />
        <OutlinedInput label="Address 2" value={address2} onChangeText={setAddress2} />
        <OutlinedInput label="City" value={city} onChangeText={setCity} />
        <OutlinedInput label="State" value={state} onChangeText={setState} />
        <OutlinedInput label="Zip" value={zip} onChangeText={setZip} keyboardType="numeric" />
        <OutlinedInput label="Emergency contact no." value={emergencyContact} onChangeText={setEmergencyContact} keyboardType="phone-pad" />

        {/* Location */}
        <AppText size={13} color={Colors.primary} bold style={styles.locationTitle}>
          Select Location
        </AppText>
        <View style={styles.mapWrap}>
          {location ? (
            <MapView
              style={styles.mapPreview}
              region={{ ...location, latitudeDelta: 0.01, longitudeDelta: 0.01 }}
              scrollEnabled={false}
              zoomEnabled={false}>
              <Marker coordinate={location} />
            </MapView>
          ) : (
            <View style={styles.mapPlaceholder}>
              <Image source={Images.locationPin} style={styles.mapPlaceholderIcon} resizeMode="contain" />
            </View>
          )}
          <View style={styles.mapBottom}>
            <AppText size={12} color={Colors.accent} style={{ flex: 1 }}>
              {locationLabel || (location ? `${location.latitude.toFixed(4)}, ${location.longitude.toFixed(4)}` : 'No location selected')}
            </AppText>
            <TouchableOpacity
              style={styles.selectLocBtn}
              onPress={() => navigation.navigate('SelectLocation', { initial: location ?? undefined })}
              activeOpacity={0.85}>
              <AppText bold size={13} color={Colors.white}>Select Location</AppText>
            </TouchableOpacity>
          </View>
        </View>

        {/* Submit */}
        <TouchableOpacity
          style={styles.submitBtn}
          onPress={handleSubmit}
          disabled={loading}
          activeOpacity={0.85}>
          <AppText bold size={16} color={Colors.white} style={{ letterSpacing: 1.5 }}>
            {loading ? 'SAVING...' : 'SUBMIT'}
          </AppText>
        </TouchableOpacity>

      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.white },
  content: { padding: 16, paddingBottom: 40 },
  photoWrap: { alignSelf: 'center', marginBottom: 20 },
  photoCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.card,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoImg: { width: 100, height: 100 },
  photoPlaceholder: { width: 60, height: 60 },
  cameraIcon: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 2,
  },
  row: { flexDirection: 'row' },
  rowItem: {},
  dropdownRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  dropIcon: { width: 14, height: 14, tintColor: Colors.accent },
  pickerScroll: { marginTop: 6 },
  pickerItem: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 4,
    backgroundColor: Colors.card,
  },
  pickerItemActive: { backgroundColor: Colors.accent },
  genderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    paddingVertical: 8,
  },
  radioItem: { flexDirection: 'row', alignItems: 'center', marginRight: 20 },
  radioImg: { width: 20, height: 20 },
  dobRow: { flexDirection: 'row', alignItems: 'center' },
  calIcon: { width: 22, height: 22, tintColor: Colors.accent },
  locationTitle: { marginBottom: 8 },
  mapWrap: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 20,
  },
  mapPreview: { width: '100%', height: 160 },
  mapPlaceholder: {
    height: 160,
    backgroundColor: Colors.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mapPlaceholderIcon: { width: 48, height: 48, tintColor: Colors.text },
  mapBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    backgroundColor: Colors.white,
  },
  selectLocBtn: {
    backgroundColor: Colors.secondary,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 6,
  },
  submitBtn: {
    backgroundColor: Colors.secondary,
    borderRadius: 30,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
});

export default AddStudentScreen;
