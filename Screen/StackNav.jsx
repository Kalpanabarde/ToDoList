import React from 'react'
import {View, Text, TextInput, SafeAreaProvider} from 'react-native'
import SignUp from '../Component/SignUp';
import Login from '../Component/Login';
import { createStackNavigator } from '@react-navigation/stack';

import BottomTabNav from './BottomTabNav';



const StackNav=()=>{

const Stack = createStackNavigator();
    return(
     <Stack.Navigator initialRouteName="SignUp">
     <Stack.Screen component={SignUp} name='SignUp' options={{headerShown:false}}/>  
      <Stack.Screen component={Login} name='Login'  options={{headerShown:false}}/>   
      <Stack.Screen component={BottomTabNav} name='MainTabs'  options={{headerShown:false}}/>
     </Stack.Navigator>

   );
}


export default StackNav;