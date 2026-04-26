import React, { useState, useCallback, useRef } from 'react';
import {
  View,
  Image,
  StyleSheet,
  ActivityIndicator,
  StatusBar,
} from 'react-native';
import MapView, { Marker, Callout } from 'react-native-maps';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppText from '../components/AppText';
import Colors from '../utils/Colors';
import { getAllStudents, Student } from '../utils/db';
import { openInMaps, showAlert } from '../utils/helpers';
import { MainStackParamList } from '../navigation/types';

const MapViewScreen: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const mapRef = useRef<MapView>(null);
  const navigation = useNavigation<NativeStackNavigationProp<MainStackParamList>>();

  useFocusEffect(
    useCallback(() => {
      getAllStudents()
        .then(data => {
          setStudents(data);
          if (data.length > 0) {
            setTimeout(() => {
              mapRef.current?.fitToCoordinates(
                data.map(s => ({ latitude: s.latitude, longitude: s.longitude })),
                { edgePadding: { top: 80, right: 60, bottom: 60, left: 60 }, animated: true },
              );
            }, 600);
          }
        })
        .catch(e => showAlert('Error', e.message))
        .finally(() => setLoading(false));
    }, []),
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={Colors.accent} />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.accent} />
      <View style={styles.header}>
        <AppText bold size={20} color={Colors.white}>Map View</AppText>
      </View>

      <MapView
        ref={mapRef}
        style={styles.map}
        initialRegion={{
          latitude: 20.5937,
          longitude: 78.9629,
          latitudeDelta: 20,
          longitudeDelta: 20,
        }}>
        {students.map(student => (
          <Marker
            key={student.id}
            coordinate={{ latitude: student.latitude, longitude: student.longitude }}
            title={student.name}>
            {/* Circular photo marker */}
            <View style={styles.markerWrap}>
              <View style={styles.markerCircle}>
                <Image
                  source={{ uri: `file://${student.photo}` }}
                  style={styles.markerPhoto}
                />
              </View>
              <View style={styles.markerTail} />
            </View>
            <Callout
              onPress={() => openInMaps(student.latitude, student.longitude, student.name)}
              style={styles.callout}>
              <View style={styles.calloutInner}>
                <Image
                  source={{ uri: `file://${student.photo}` }}
                  style={styles.calloutPhoto}
                />
                <AppText bold size={14} color={Colors.primary} style={{ marginLeft: 8 }}>
                  {student.name}
                </AppText>
              </View>
              <AppText size={11} color={Colors.accent} style={styles.calloutHint}>
                Tap to open in Maps
              </AppText>
            </Callout>
          </Marker>
        ))}
      </MapView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.white },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  header: {
    backgroundColor: Colors.accent,
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  map: { flex: 1 },
  markerWrap: { alignItems: 'center' },
  markerCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 2.5,
    borderColor: Colors.accent,
    overflow: 'hidden',
    backgroundColor: Colors.card,
  },
  markerPhoto: { width: 50, height: 50 },
  markerTail: {
    width: 0,
    height: 0,
    borderLeftWidth: 7,
    borderRightWidth: 7,
    borderTopWidth: 10,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: Colors.accent,
    marginTop: -1,
  },
  callout: { padding: 8, minWidth: 160 },
  calloutInner: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  calloutPhoto: { width: 36, height: 36, borderRadius: 18 },
  calloutHint: { textAlign: 'center' },
});

export default MapViewScreen;
