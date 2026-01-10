import React from "react";
import {
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
  Text,
  Image,
  ImageSourcePropType,
} from "react-native";

interface FloatingButtonProps {
  onPress: () => void;
  image?: ImageSourcePropType; 
  style?: ViewStyle;
}

const FloatingButton: React.FC<FloatingButtonProps> = ({
  onPress,
  image,
  style,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={[styles.fab, style]}
    >
      {/* <Text style={styles.icon}>{icon}</Text>
       */}
       <Image source={image} style={styles.icon} />
    </TouchableOpacity>
  );
};

export default FloatingButton;
const styles = StyleSheet.create({
  fab: {
    position: "absolute",
    right: 20,
    bottom: 24,
    width: 60,
    height: 60,
    borderRadius: 100,
    backgroundColor: "#2463EB",
    justifyContent: "center",
    alignItems: "center",
    elevation: 6, // Android
    shadowColor: "#000", // iOS
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  icon: {
   height:24,
   width:24,
   tintColor:'white',
    marginTop: -2,
  },
});
