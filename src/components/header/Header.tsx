import { Image, ImageSourcePropType, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { IMAGES } from "../../utils/constants/ImageConstants";
import React from "react";

interface HeaderProps {
title:String,
leftIcon?:ImageSourcePropType,
rightIcon?:ImageSourcePropType,
onLeftPress?: ()=> void,
onRightPress?:()=> void
}

const Header: React.FC<HeaderProps>=({
    title,
    leftIcon,
    rightIcon,
    onLeftPress,
    onRightPress
})=>{
    return (
       <SafeAreaView edges={["top"]} style={styles.safeArea}>
      <View style={styles.container}>
        {/* Left */}
        <View style={styles.side}>
          {leftIcon && (
            <TouchableOpacity onPress={onLeftPress}>
              <Image source={leftIcon} style={styles.icon} />
            </TouchableOpacity>
          )}
        </View>

        {/* Title */}
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>

        {/* Right */}
        <View style={styles.side}>
          {rightIcon && (
            <TouchableOpacity onPress={onRightPress}>
              <Image source={rightIcon} style={styles.icon} />
            </TouchableOpacity>
          )}
        </View>
      </View>
    </SafeAreaView>
    )

}

export default Header;
const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: "#fff",
  },
  container: {
    height: 56,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F2F5",
  },
  side: {
    width: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    width: 24,
    height: 24,
    resizeMode: "contain",
  },
  title: {
    flex: 1,
    textAlign: "center",
    fontSize: 20,
    fontWeight: "700",
    color: "#000",
  },
});
