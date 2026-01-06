import { Image, Settings, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import Dashboard from '../screens/dashboard/DashBoard'
import PatientScreen from '../screens/patient/PatientScreen'
import QueueScreen from '../screens/queue/QueueScreen'
import VisitScreen from '../screens/visit/VisitScreen'
import SettingScreen from '../screens/Settings/SettingScreen'
import { IMAGES } from '../utils/constants/ImageConstants'

export type TabParamsList ={
    Dashboard:undefined,
    Patient:undefined,
    Queue:undefined,
    Settings:undefined,
    Visits:undefined

}

const Tab=createBottomTabNavigator<TabParamsList>();

const TabNavigation = () => {

  return (
    <Tab.Navigator screenOptions={({route})=>({
        headerShown:false,
        tabBarStyle:{
            height:64,
            paddingBottom:8
        },
        tabBarActiveTintColor:'#0D121C',
        tabBarInactiveTintColor:'#4D6699',

        tabBarIcon:({focused})=>{
            const iconMap = {
                Dashboard:IMAGES.Home,
                Patient:IMAGES.Patient,
                Queue:IMAGES.Queue,
                Visits:IMAGES.Visit,
                Settings:IMAGES.Setting
            }

            return (
                <Image 
                source={iconMap[route.name]}
                style={{
                    width:24,
                    height:24,
                    tintColor: focused ? "#0D121C" : "#4D6699"
                }}
                />
            )


        }
    })}  >
       <Tab.Screen name='Dashboard' component={Dashboard}/>
       <Tab.Screen name='Patient' component={PatientScreen}/> 
       <Tab.Screen name='Queue' component={QueueScreen}/> 
       <Tab.Screen name='Visits' component={VisitScreen}/> 
       <Tab.Screen name='Settings' component={SettingScreen}/> 


    </Tab.Navigator>
  )
}

export default TabNavigation

const styles = StyleSheet.create({})