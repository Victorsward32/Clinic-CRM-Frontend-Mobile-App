import React from "react";
import {
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
  Text,
} from "react-native";

interface FloatingButtonProps {
  onPress: () => void;
  icon?: string; // "+"
  style?: ViewStyle;
}

const FloatingButton: React.FC<FloatingButtonProps> = ({
  onPress,
  icon = "+",
  style,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={[styles.fab, style]}
    >
      <Text style={styles.icon}>{icon}</Text>
    </TouchableOpacity>
  );
};

export default FloatingButton;
const styles = StyleSheet.create({
  fab: {
    position: "absolute",
    right: 20,
    bottom: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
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
    fontSize: 28,
    color: "#fff",
    fontWeight: "600",
    marginTop: -2,
  },
});
