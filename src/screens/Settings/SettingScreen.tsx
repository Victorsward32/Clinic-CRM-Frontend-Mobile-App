import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Header from '../../components/header/Header'
import { IMAGES } from '../../utils/constants/ImageConstants'

const SettingScreen = () => {
    return (
        <View>
            <Header title="Settings" leftIcon={IMAGES.Profile} />
            <Text>SettingScreen</Text>

        </View>
    )
}

export default SettingScreen

const styles = StyleSheet.create({})