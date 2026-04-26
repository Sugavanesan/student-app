import { useState, useCallback } from 'react';
import Geolocation from 'react-native-geolocation-service';
import { Platform } from 'react-native';
import { request, PERMISSIONS, RESULTS } from 'react-native-permissions';
import { showAlert } from '../utils/helpers';

export interface Coords {
  latitude: number;
  longitude: number;
}

export const useLocation = () => {
  const [location, setLocation] = useState<Coords | null>(null);
  const [loading, setLoading] = useState(false);

  const requestPermission = async (): Promise<boolean> => {
    const permission =
      Platform.OS === 'ios'
        ? PERMISSIONS.IOS.LOCATION_WHEN_IN_USE
        : PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION;
    const result = await request(permission);
    return result === RESULTS.GRANTED;
  };

  const getCurrentLocation = useCallback(async (): Promise<Coords | null> => {
    setLoading(true);
    const granted = await requestPermission();
    if (!granted) {
      showAlert('Permission Denied', 'Location permission is required');
      setLoading(false);
      return null;
    }
    return new Promise(resolve => {
      Geolocation.getCurrentPosition(
        pos => {
          const coords: Coords = {
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude,
          };
          setLocation(coords);
          setLoading(false);
          resolve(coords);
        },
        err => {
          showAlert('Location Error', err.message);
          setLoading(false);
          resolve(null);
        },
        { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 },
      );
    });
  }, []);

  return { location, loading, getCurrentLocation };
};
