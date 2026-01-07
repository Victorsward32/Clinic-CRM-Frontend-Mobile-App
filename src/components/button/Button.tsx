import React from "react";
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  ActivityIndicator,
} from "react-native";
 
type ButtonVariant = "primary" | "secondary";

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = "primary",
  disabled = false,
  loading = false,
  style,
  textStyle,
}) => {
  const isPrimary = variant === "primary";

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      disabled={disabled || loading}
      style={[
        styles.base,
        isPrimary ? styles.primary : styles.secondary,
        disabled && styles.disabled,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={isPrimary ? "#fff" : "#2563EB"} />
      ) : (
        <Text
          style={[
            styles.text,
            isPrimary ? styles.primaryText : styles.secondaryText,
            textStyle,
          ]}
        >
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
};

export default Button;
const styles = StyleSheet.create({
  base: {
    height: 48,
    borderRadius: 8,
    paddingHorizontal: 20,
    justifyContent: "center",
    alignItems: "center",
    minWidth: 120,
  },

  primary: {
    backgroundColor: "#2563EB", // blue
  },

  secondary: {
    backgroundColor: "#F1F5F9",
    borderWidth: 1,
    borderColor: "#cfd9e7ff",
  },

  disabled: {
    opacity: 0.6,
  },

  text: {
    fontSize: 16,
    fontWeight: "600",
  },

  primaryText: {
    color: "#FFFFFF",
  },

  secondaryText: {
    color: "#0F172A",
  },
});

