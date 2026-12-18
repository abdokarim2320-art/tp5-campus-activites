
import { Tabs } from 'expo-router';

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{
      headerShown: false,
      tabBarActiveTintColor: '#003796',
      tabBarInactiveTintColor: '#777777',
    }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Accueil',
        }}
      />

      <Tabs.Screen
        name="activites"
        options={{
          title: 'Activités',
        }}
      />

      <Tabs.Screen
        name="infos"
        options={{
          title: 'Infos',
        }}
      />
    </Tabs>
  );
}
