import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';

import { TaskProvider } from './context/TaskContext';
import ProgressScreen from './screens/ProgressScreen';
import TasksScreen from './screens/TasksScreen';
import { colors } from './theme';

const Tab = createBottomTabNavigator();
const navigationTheme = {
  ...DefaultTheme,
  colors: { ...DefaultTheme.colors, primary: colors.green, background: colors.background, card: colors.white, text: colors.text, border: colors.border },
};

function TaskTabs() {
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.green,
        tabBarInactiveTintColor: colors.secondary,
        tabBarLabelPosition: 'below-icon',
        tabBarLabelStyle: styles.tabLabel,
        tabBarStyle: [styles.tabBar, { height: 76 + insets.bottom, paddingBottom: insets.bottom + 8 }],
        tabBarIcon: ({ focused, color }) => (
          <View style={[styles.tabIcon, focused && styles.activeIcon]}>
            <MaterialCommunityIcons name={route.name === 'Tasks' ? 'format-list-checks' : 'chart-bar'} size={25} color={color} />
          </View>
        ),
      })}
    >
      <Tab.Screen name="Tasks" component={TasksScreen} />
      <Tab.Screen name="Progress" component={ProgressScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      {/* Both tabs share the same tasks, even when switching screens. */}
      <TaskProvider>
        <NavigationContainer theme={navigationTheme}>
          <StatusBar style="dark" />
          <TaskTabs />
        </NavigationContainer>
      </TaskProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  tabBar: { backgroundColor: colors.white, borderTopColor: colors.border, borderTopWidth: 1, paddingTop: 10, elevation: 0 },
  tabLabel: { fontSize: 12, fontWeight: '600', marginTop: 4 },
  tabIcon: { width: 62, height: 32, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  activeIcon: { backgroundColor: colors.active },
});
