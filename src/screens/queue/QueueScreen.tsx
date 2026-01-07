import { ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Header from '../../components/header/Header'
import { IMAGES } from '../../utils/constants/ImageConstants'
import CurrentPatientCard from '../../components/currentPatientCard/CurrentPatientCard'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import UserList from '../../components/userList/UserList'

const QueueScreen = () => {
    return (
        <SafeAreaProvider>
            <Header
                title="Queue Management"
                leftIcon={IMAGES.Profile}
            />
            <View style={styles.main_container}>
            <Text style={styles.title} > {"Current Patient" }</Text>

            <CurrentPatientCard name={"Sumit Patel"} token='1'/>
            <Text style={styles.title} > {"Queue" }</Text>

            <ScrollView>
                <UserList title='Sumit Jadhav' subtitle={`Token no: 2`} image=''/>
                <UserList title='Diksha Jadhav' subtitle={`Token no: 3`} image=''/>
                <UserList title='Shreyash Yadav' subtitle={`Token no: 4`} image=''/>
                <UserList title='Anand Saroj' subtitle={`Token no: 5`} image=''/>
                <UserList title='Piyush Chaudhari' subtitle={`Token no: 6`} image=''/>
               
            </ScrollView>
            

            </View>
        </SafeAreaProvider>
    )
}

export default QueueScreen

const styles = StyleSheet.create({
    main_container:{
        flex:1,
        paddingHorizontal:20,
        paddingVertical:10,
        gap:20,

    },
    title:{
fontSize:24,
color:'black',
fontWeight:700
}

})