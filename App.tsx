import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import WellcomePage from './components/Wellcome_components/Wellcome.page';
import ConnectPage from './components/MainPage/Connect.page';
import AuthPage from './components/Auth/Auth.page';
import StartWorkPage from './components/StartWork/StartWork.page';
import UserFamilySettings from './components/UserSettings/UserSetting.page';

const Stack = createNativeStackNavigator();

function App() {
  return (
    <SafeAreaProvider>
      <AppContent />
    </SafeAreaProvider>
  );
}
const screenOptions: any = {
  headerShown: false,
  header: undefined,
  contentStyle: {
    backgroundColor: 'transparent',
  },
  animationDuration: 300,
  animation: 'fade',
  gestureEnabled: false,
  statusBarStyle: 'light',
  statusBarHidden: false,
  statusBarTranslucent: true,
  navigationBarColor: 'transparent',
  orientation: 'portrait',
};
function AppContent() {
  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Connect"
          screenOptions={screenOptions}
        >
          <Stack.Screen name="Start" component={StartWorkPage} />
          <Stack.Screen name="Wellcome" component={WellcomePage} />
          <Stack.Screen name="Family" component={UserFamilySettings} />
          <Stack.Screen name="Auth" component={AuthPage} />
          <Stack.Screen name="Connect" component={ConnectPage} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  gradients: {
    ...StyleSheet.absoluteFill,
  },
  safe: {
    flex: 1,
    backgroundColor: 'black',
  },
  container: {
    flex: 1,
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  gr1: {
    position: 'absolute',
    left: -90,
    top: '15%',
    width: '60%',
    height: '50%',
  },
  gr2: {
    position: 'absolute',
    right: -50,
    top: '10%',
    width: '50%',
    height: '80%',
  },
  card: {
    width: '100%',
    justifyContent: 'space-between',
  },
  header: {
    alignItems: 'center',
  },
});

export default App;
