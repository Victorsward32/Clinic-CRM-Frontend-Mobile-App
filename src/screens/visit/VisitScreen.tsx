import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Header from '../../components/header/Header'
import { IMAGES } from '../../utils/constants/ImageConstants'

const VisitScreen = () => {
  return (
    <View>
         <Header
                title="Visit"
                leftIcon={IMAGES.Profile}
                // rightIcon={IMAGES.Plus}
                // onRightPress={() => console.log("Notifications")}
            />
      <Text>VisitScreen</Text>
    </View>
  )
}

export default VisitScreen

const styles = StyleSheet.create({})