# MAD Mobile Frontend

Mobile application for Code Analysis and Learning platform built with React Native.

## Features

- **User Authentication**: Sign up and login functionality
- **Code Submission**: Submit code for analysis
- **Code Analysis**: Receive detailed analysis and suggestions
- **Submission History**: View past submissions and results
- **User Profile**: Manage account settings and preferences
- **Dashboard**: Overview of statistics and quick actions

## Project Structure

```
frontend/
├── android/                  # Android native code
├── ios/                      # iOS native code
├── src/
│   ├── config/
│   │   ├── theme.js         # App theme configuration
│   │   └── constants.js     # App constants
│   ├── navigation/
│   │   └── AppNavigator.js  # Navigation setup
│   ├── screens/             # Screen components
│   ├── components/          # Reusable components
│   ├── services/            # API services
│   ├── context/             # Global state management
│   ├── utils/               # Utility functions
│   └── assets/              # Images, icons, fonts
├── App.js                    # Root component
├── index.js                  # Entry point
└── package.json
```

## Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0
- React Native CLI
- Xcode (for iOS development)
- Android Studio (for Android development)

## Installation

1. Install dependencies:
```bash
npm install
```

2. Install pod dependencies (iOS only):
```bash
cd ios && pod install && cd ..
```

## Running the App

### Android
```bash
npm run android
```

### iOS
```bash
npm run ios
```

### Start Metro Server
```bash
npm start
```

## API Configuration

Update the API base URL in `src/config/constants.js`:

```javascript
export const API_BASE_URL = 'http://your-backend-url/api';
```

## Environment Variables

Create a `.env` file in the root directory:

```
REACT_APP_API_URL=http://localhost:5000/api
```

## Available Scripts

- `npm run android` - Build and run on Android
- `npm run ios` - Build and run on iOS
- `npm start` - Start Metro bundler
- `npm test` - Run tests
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript compiler

## Technologies Used

- **React Native** - Mobile framework
- **React Navigation** - Navigation library
- **Axios** - HTTP client
- **AsyncStorage** - Local storage
- **React Context** - State management
- **React Native Vector Icons** - Icon library

## Contributing

1. Create a feature branch
2. Make your changes
3. Submit a pull request

## License

MIT

## Support

For issues and questions, please open an issue in the repository.
