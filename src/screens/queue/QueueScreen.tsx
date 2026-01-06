import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Header from '../../components/header/Header'
import { IMAGES } from '../../utils/constants/ImageConstants'

const QueueScreen = () => {
    return (
        <View>
            <Header
                title="Queue Management"
                leftIcon={IMAGES.Profile}
                rightIcon={IMAGES.Plus}
                onRightPress={() => console.log("Notifications")}
            />
            <Text>QueueScreen</Text>
        </View>
    )
}

export default QueueScreen

const styles = StyleSheet.create({})