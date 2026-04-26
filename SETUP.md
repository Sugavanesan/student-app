# Student App – Setup Guide

## Prerequisites
- Node.js >= 18
- React Native CLI environment: https://reactnative.dev/docs/set-up-your-environment
- Android Studio (Android) / Xcode (iOS)
- Google Maps API Key

---

## 1. Install Dependencies

```bash
npm install
```

---

## 2. App Icon Setup

Use `src/assets/Group 1379.png` (student illustration) as your app icon source.
Resize it to the following sizes using any image editor (Figma, Photoshop, etc.):

### Android — replace files in `android/app/src/main/res/`
| Folder          | ic_launcher.png | ic_launcher_round.png |
|-----------------|-----------------|-----------------------|
| mipmap-mdpi     | 48×48           | 48×48                 |
| mipmap-hdpi     | 72×72           | 72×72                 |
| mipmap-xhdpi    | 96×96           | 96×96                 |
| mipmap-xxhdpi   | 144×144         | 144×144               |
| mipmap-xxxhdpi  | 192×192         | 192×192               |

### iOS — add files to `ios/student_app/Images.xcassets/AppIcon.appiconset/`
| Filename              | Size       |
|-----------------------|------------|
| Icon-20@2x.png        | 40×40      |
| Icon-20@3x.png        | 60×60      |
| Icon-29@2x.png        | 58×58      |
| Icon-29@3x.png        | 87×87      |
| Icon-40@2x.png        | 80×80      |
| Icon-40@3x.png        | 120×120    |
| Icon-60@2x.png        | 120×120    |
| Icon-60@3x.png        | 180×180    |
| Icon-1024.png         | 1024×1024  |

### iOS Splash Icon — add to `ios/student_app/Images.xcassets/SplashIcon.imageset/`
| Filename              | Size       |
|-----------------------|------------|
| splash_icon.png       | 150×150    |
| splash_icon@2x.png    | 300×300    |
| splash_icon@3x.png    | 450×450    |

---

## 3. Splash Screen

### Android
Already configured via `SplashTheme` in `styles.xml` + `splash_screen.xml` drawable.
- Background: `#07575B` (teal)
- Icon: `@mipmap/ic_launcher` centered
- `MainActivity.kt` switches to `AppTheme` before React Native renders

### iOS
Already configured via `LaunchScreen.storyboard`:
- Background: `#07575B` (teal)
- Centered `SplashIcon` image (150×150) + "Student App" white label
- Add your splash icon PNGs to `SplashIcon.imageset/` as described above

---

## 4. Android Setup

### Add Google Maps API Key
In `android/app/src/main/AndroidManifest.xml`, replace:
```xml
android:value="YOUR_GOOGLE_MAPS_API_KEY"
```

### Run
```bash
npm run android
```

---

## 5. iOS Setup

```bash
bundle install
cd ios && bundle exec pod install && cd ..
```

Add to `ios/student_app/AppDelegate.swift` inside `application(_:didFinishLaunchingWithOptions:)`:
```swift
import GoogleMaps
GMSServices.provideAPIKey("YOUR_GOOGLE_MAPS_API_KEY")
```

```bash
npm run ios
```

---

## 6. Navigation Flow

```
Splash → SignIn / SignUp
              ↓ (auth state via AuthContext)
         HomeScreen  (3 cards + logout oval button)
           ├── Add Student  → AddStudentScreen → SelectLocationScreen
           ├── View Student → ViewStudentsScreen → StudentDetailScreen
           ├── Map View     → MapViewScreen
           └── (oval btn)   → LogoutScreen
```

---

## 7. Theme Colors

| Token      | Hex       |
|------------|-----------|
| primary    | `#042026` |
| secondary  | `#003B46` |
| accent     | `#07575B` |
| text       | `#66A5AD` |
| white      | `#FFFFFF` |
| card       | `#C8DFE3` |
