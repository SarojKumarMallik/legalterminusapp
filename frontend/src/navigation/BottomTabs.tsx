import React from 'react';
import { View, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/FontAwesome5';

import HomeScreen from '../screens/HomeScreen';
import ServiceScreen from '../screens/ServiceScreen';
import AboutScreen from '../screens/AboutScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

const PRIMARY = '#2FA84F';
const GRAY = '#8E8E8E';

/* ---------- HEADER RIGHT ---------- */
const HeaderRight = () => (
  <View style={styles.headerRight}>
    <TouchableOpacity style={styles.headerIcon}>
      <Image
        source={require('../assets/icons/comment.png')}
        style={styles.headerImage}
        resizeMode="contain"
      />
    </TouchableOpacity>

    <TouchableOpacity style={styles.headerIcon}>
      <Image
        source={require('../assets/icons/notification.png')}
        style={styles.headerImage}
        resizeMode="contain"
      />
    </TouchableOpacity>
  </View>
);

/* ---------- HEADER LEFT ---------- */
const HeaderLeft = () => (
  <Image
    source={require('../assets/schoolvoice.png')}
    style={styles.logo}
    resizeMode="contain"
  />
);

/* ---------- BOTTOM TABS ---------- */
const BottomTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerTitle: '',

        headerLeft: () => <HeaderLeft />,
        headerRight: () => <HeaderRight />,

        /* ✅ HEADER GREEN BACKGROUND */
        headerStyle: {
          backgroundColor: PRIMARY,
        },

        /* ✅ PROPER SPACING */
        headerLeftContainerStyle: {
          paddingLeft: 8,
        },
        headerRightContainerStyle: {
          paddingRight: 8,
        },

        tabBarActiveTintColor: PRIMARY,
        tabBarInactiveTintColor: GRAY,
        tabBarStyle: styles.tabBar,

        tabBarIcon: ({ color }) => {
          let iconName = 'home';

          if (route.name === 'Home') iconName = 'home';
          if (route.name === 'Service') iconName = 'tools';
          if (route.name === 'About') iconName = 'info-circle';
          if (route.name === 'Profile') iconName = 'user';

          return <Icon name={iconName} size={18} color={color} solid />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Service" component={ServiceScreen} />
      <Tab.Screen name="About" component={AboutScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

export default BottomTabs;

/* ---------- STYLES ---------- */
const styles = StyleSheet.create({
  tabBar: {
    height: 60,
    paddingBottom: 6,
  },

  logo: {
    width: 110,
    height: 40,
    marginLeft: 16,
    tintColor: '#fff', // ✅ makes logo white if PNG supports it
  },

  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  headerIcon: {
    paddingHorizontal: 10,
    paddingVertical: 6,
  },

  headerImage: {
    width: 22,
    height: 22,
    tintColor: '#fff', 
  },
});
