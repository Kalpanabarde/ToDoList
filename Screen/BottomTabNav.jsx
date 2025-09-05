import React from 'react'
import {View, Text, TextInput, SafeAreaProvider} from 'react-native'

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import Home from '../Component/Home';
import AddTask from '../Component/AddTask'
import NoteSection from '../Component/NoteSection'

import Icon from 'react-native-vector-icons/Ionicons';


const BottomTabNav=()=>{

    const Tab= createBottomTabNavigator();


    return(
<Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false, 
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === "Home") {
            iconName = focused ? "home" : "home-outline";
          } else if (route.name === "Tasks") {
            iconName = focused ? "list" : "list-outline";
          } else if (route.name === "AddTask") {
            iconName = focused ? "add-circle" : "add-circle-outline";
          } else if (route.name === "Notes") {
            iconName = focused ? "document-text" : "document-text-outline";
          }

          return <Icon name={iconName} size={size} color='#ffff' />;
        },
        tabBarActiveTintColor: "#edf0f3ff",
        tabBarInactiveTintColor: "gray",
        tabBarStyle: {
          backgroundColor: "#5a9093ff",
          height: 60,
          paddingBottom: 5,
          color:'#ffff'
        },
        tabBarLabelStyle: {
          fontSize: 12,
          color:'#ffff'
        },
      })}
    >
    <Tab.Screen component={Home} name="Home"/>
    <Tab.Screen component={AddTask} name="AddTask" />
   
    <Tab.Screen component={NoteSection} name="Notes"/>
   

        
        </Tab.Navigator>);
}


export default BottomTabNav;