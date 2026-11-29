import * as React from 'react';
import { Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import AccountScreen from '../screens/AccountScreen';
import FeedScreen from '../screens/FeedScreen';
import ExploreScreen from '../screens/ExploreScreen';
import PeopleScreen from '../screens/PeopleScreen';
import ProfileScreen from '../screens/ProfileScreen';
import ItemDetailScreen from '../screens/ItemDetailScreen';
import ReviewEditorScreen from '../screens/ReviewEditorScreen';
import UserProfileScreen from '../screens/UserProfileScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const makeStack = (rootName, rootComponent, rootTitle) => () =>
  (
    <Stack.Navigator>
      <Stack.Screen
        name={rootName}
        component={rootComponent}
        options={{ title: rootTitle }}
      />
      <Stack.Screen
        name="ItemDetail"
        component={ItemDetailScreen}
        options={{ title: 'Detalhe' }}
      />
      <Stack.Screen
        name="ReviewEditor"
        component={ReviewEditorScreen}
        options={{ title: 'Crítica' }}
      />
      <Stack.Screen
        name="UserProfile"
        component={UserProfileScreen}
        options={{ title: 'Utilizador' }}
      />
    </Stack.Navigator>
  );

const FeedStack = makeStack('FeedHome', FeedScreen, 'Feed');
const ExploreStack = makeStack('ExploreHome', ExploreScreen, 'Explorar');
const PeopleStack = makeStack('PeopleHome', PeopleScreen, 'Pessoas');
const ProfileStack = makeStack('ProfileHome', ProfileScreen, 'Perfil');

const icon = emoji => () => <Text style={{ fontSize: 20 }}>{emoji}</Text>;



export default function StackNavigator() {
    return (
      <NavigationContainer>
        <Tab.Navigator
          initialRouteName="Conta"
          screenOptions={{ headerShown: false, tabBarHideOnKeyboard: true }}
        >
          <Tab.Screen
            name="Conta"
            component={AccountScreen}
            options={{ headerShown: true, tabBarIcon: icon('👤') }}
          />
          <Tab.Screen
            name="Feed"
            component={FeedStack}
            options={{ tabBarIcon: icon('📰') }}
          />
          <Tab.Screen
            name="Explorar"
            component={ExploreStack}
            options={{ tabBarIcon: icon('🔎') }}
          />
          <Tab.Screen
            name="Pessoas"
            component={PeopleStack}
            options={{ tabBarIcon: icon('👥') }}
          />
          <Tab.Screen
            name="Perfil"
            component={ProfileStack}
            options={{ tabBarIcon: icon('⭐') }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    );
}
