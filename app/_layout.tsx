import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { MD3LightTheme, PaperProvider } from 'react-native-paper';

// Define un tema basado en el estándar claro
const theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#6200ee',
    secondaryContainer: '#e8def8',
    surfaceVariant: '#ffffff'
  },
};

export default function RootLayout() {
  return (
    <PaperProvider theme={theme}>
      <Tabs screenOptions={{ 
        tabBarActiveTintColor: '#6200ee',
        headerTitleAlign: 'center' 
      }}>
        <Tabs.Screen
          name="index"
          options={{
            title: 'Inicio',
            tabBarIcon: ({ color }) => <MaterialCommunityIcons name="home" size={28} color={color} />,
          }}
        />
        <Tabs.Screen
          name="alta"
          options={{
            title: 'Alta Puerto',
            tabBarIcon: ({ color }) => <MaterialCommunityIcons name="account-plus" size={28} color={color} />,
          }}
        />
        <Tabs.Screen
          name="listado"
          options={{
            title: 'Listado',
            tabBarIcon: ({ color }) => <MaterialCommunityIcons name="format-list-bulleted" size={28} color={color} />,
          }}
        />
      </Tabs>
    </PaperProvider>
  );
}