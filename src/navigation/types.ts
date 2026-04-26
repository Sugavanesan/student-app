export type AuthStackParamList = {
  Splash: undefined;
  SignIn: undefined;
  SignUp: undefined;
};

export type MainStackParamList = {
  Home: undefined;
  AddStudent: {
    pickedLocation?: { latitude: number; longitude: number };
    locationLabel?: string;
  };
  SelectLocation: { initial?: { latitude: number; longitude: number } };
  ViewStudents: undefined;
  MapView: undefined;
  StudentDetail: { studentId: number };
  Logout: undefined;
};
