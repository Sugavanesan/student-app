import { Alert, Linking, Platform } from 'react-native';

export const showAlert = (title: string, message: string): void =>
  Alert.alert(title, message);

export const openInMaps = (
  latitude: number,
  longitude: number,
  label = 'Student Location',
): void => {
  const url =
    Platform.OS === 'ios'
      ? `maps:0,0?q=${label}@${latitude},${longitude}`
      : `geo:${latitude},${longitude}?q=${latitude},${longitude}(${label})`;

  Linking.canOpenURL(url).then(supported => {
    if (supported) {
      Linking.openURL(url);
    } else {
      Linking.openURL(
        `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`,
      );
    }
  });
};

export const formatDate = (dateStr: string): string => {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};
