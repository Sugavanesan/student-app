import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  StatusBar,
} from 'react-native';
import MapView, { Marker, Region } from 'react-native-maps';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MainStackParamList } from '../navigation/types';
import AppText from '../components/AppText';
import Colors from '../utils/Colors';
import { useLocation } from '../hooks/useLocation';

type Props = NativeStackScreenProps<MainStackParamList, 'SelectLocation'>;

const SelectLocationScreen: React.FC<Props> = ({ navigation, route }) => {
  const { getCurrentLocation, loading } = useLocation();
  const mapRef = useRef<MapView>(null);
  const initial = route.params?.initial;

  const [marker, setMarker] = useState<{ latitude: number; longitude: number } | null>(
    initial ?? null,
  );
  const [region, setRegion] = useState<Region | null>(
    initial ? { ...initial, latitudeDelta: 0.01, longitudeDelta: 0.01 } : null,
  );

  useEffect(() => {
    if (!initial) {
      getCurrentLocation().then(coords => {
        if (coords) {
          const r: Region = { ...coords, latitudeDelta: 0.01, longitudeDelta: 0.01 };
          setRegion(r);
          setMarker(coords);
          mapRef.current?.animateToRegion(r, 800);
        }
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleAdd = () => {
    if (!marker) return;
    navigation.navigate('AddStudent', {
      pickedLocation: marker,
      locationLabel: `${marker.latitude.toFixed(5)}, ${marker.longitude.toFixed(5)}`,
    });
  };

  const handleMyLocation = async () => {
    const coords = await getCurrentLocation();
    if (coords) {
      const r: Region = { ...coords, latitudeDelta: 0.01, longitudeDelta: 0.01 };
      setMarker(coords);
      mapRef.current?.animateToRegion(r, 600);
    }
  };

  if (!region && loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={Colors.accent} />
        <AppText size={13} color={Colors.text} style={{ marginTop: 12 }}>
          Getting your location…
        </AppText>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.accent} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <AppText size={22} color={Colors.white}>←</AppText>
        </TouchableOpacity>
        <AppText bold size={18} color={Colors.white}>Select Location</AppText>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <AppText size={22} color={Colors.white}>✕</AppText>
        </TouchableOpacity>
      </View>

      {/* Map */}
      <View style={styles.mapContainer}>
        <MapView
          ref={mapRef}
          style={styles.map}
          initialRegion={
            region ?? {
              latitude: 20.5937,
              longitude: 78.9629,
              latitudeDelta: 20,
              longitudeDelta: 20,
            }
          }
          onPress={e => setMarker(e.nativeEvent.coordinate)}>
          {marker && (
            <Marker
              coordinate={marker}
              draggable
              onDragEnd={e => setMarker(e.nativeEvent.coordinate)}
            />
          )}
        </MapView>

        {/* My location button */}
        <TouchableOpacity style={styles.myLocBtn} onPress={handleMyLocation} activeOpacity={0.85}>
          <AppText size={20}>⊕</AppText>
        </TouchableOpacity>
      </View>

      {/* ADD button */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.addBtn, !marker && styles.addBtnDisabled]}
          onPress={handleAdd}
          disabled={!marker}
          activeOpacity={0.85}>
          <AppText bold size={16} color={Colors.white} style={{ letterSpacing: 1.5 }}>
            ADD
          </AppText>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.white },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  header: {
    backgroundColor: Colors.accent,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
  mapContainer: { flex: 1 },
  map: { flex: 1 },
  myLocBtn: {
    position: 'absolute',
    right: 16,
    bottom: 80,
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  footer: {
    padding: 16,
    backgroundColor: Colors.white,
  },
  addBtn: {
    backgroundColor: Colors.secondary,
    borderRadius: 30,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addBtnDisabled: { opacity: 0.5 },
});

export default SelectLocationScreen;
