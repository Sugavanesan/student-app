# Student App – Project Rules

## Tech Stack
- React Native (TypeScript)
- Navigation: React Navigation (Stack)
- Storage: SQLite or AsyncStorage
- Maps: react-native-maps

## Project Structure
```
src/
  assets/         # Images and static files
  components/     # Reusable UI components
  screens/        # One file per screen
  navigation/     # Navigator definitions
  utils/          # Colors, helpers, constants
```

## Screens
- `SplashScreen` – App intro with LOG IN / SignUp
- `SignInScreen` – Username + Password login
- `SignUpScreen` – Username, Phone, Password, Confirm Password
- `HomeScreen` – Dashboard with Add Student, View Student, Map View cards
- `AddStudentScreen` – Form to add student with photo, fields, location picker
- `ViewStudentScreen` – List of students with photo, name, class, school
- `StudentDetailScreen` – Full profile: photo, info cards, parents, address, map
- `MapViewScreen` – Map with all student pins (photo markers)
- `SelectLocationScreen` – Map picker to set student location

## Theme & Colors
Use only values from `src/utils/Colors.tsx`:
- `primary`: `#042026`
- `secondary`: `#003B46`
- `accent`: `#07575B`
- `text`: `#66A5AD`
- `white`: `#FFFFFF`
- Background cards / form panels: `#C8DFE3` (light teal)
- Screen background: `#FFFFFF`

## Coding Rules
- All files use `.tsx` extension
- Functional components only, no class components
- Use `StyleSheet.create` for all styles — no inline styles
- No hardcoded color strings; always import from `Colors`
- Each screen is a default export in its own file under `src/screens/`
- Reusable UI pieces (InputField, PrimaryButton, StudentCard) go in `src/components/`
- Navigation prop types must be typed using `NativeStackScreenProps`
- No `any` types — use proper TypeScript interfaces
- Keep components small; extract sub-components when JSX exceeds ~80 lines

## Naming Conventions
- Components & screens: `PascalCase`
- Functions, variables: `camelCase`
- Constants: `UPPER_SNAKE_CASE`
- Style keys: `camelCase`

## Student Data Model
```ts
interface Student {
  id: string;
  name: string;
  photo: string;        // local URI
  class: string;
  section: string;
  schoolName: string;
  gender: 'Male' | 'Female';
  dob: string;          // DD/MM/YYYY
  bloodGroup: string;
  fatherName: string;
  motherName: string;
  parentContact: string;
  emergencyContact: string;
  address1: string;
  address2?: string;
  city: string;
  state: string;
  zip: string;
  latitude: number;
  longitude: number;
}
```

## Navigation Stack Order
`Splash → SignIn / SignUp → Home → AddStudent / ViewStudent / MapView → StudentDetail / SelectLocation`
