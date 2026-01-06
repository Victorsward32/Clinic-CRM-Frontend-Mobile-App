import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Header from '../../components/header/Header'
import { IMAGES } from '../../utils/constants/ImageConstants'

const PatientScreen = () => {
  return (
    <View>
         <Header
  title="Patient"
  leftIcon={IMAGES.Profile}
  rightIcon={IMAGES.Plus}
  onLeftPress={() => console.log("Profile")}
  onRightPress={() => console.log("Notifications")}
/>
      <Text>PatientScreen</Text>
    </View>
  )
}

export default PatientScreen

const styles = StyleSheet.create({})