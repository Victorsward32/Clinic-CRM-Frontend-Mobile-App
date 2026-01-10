import React from "react";
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { IMAGES } from "../../utils/constants/ImageConstants";
import { useNavigation } from "@react-navigation/native";

interface ShortcutItemProps {
  label: string;
  icon: any;
  onPress: () => void;
}

const ShortcutItem: React.FC<ShortcutItemProps> = ({
  label,
  icon,
  onPress,
}) => {

  return (
    <TouchableOpacity style={styles.item} onPress={onPress} activeOpacity={0.8}>
      <View style={styles.iconWrapper}>
        <Image source={icon} style={styles.icon} />
      </View>
      <Text style={styles.label}>{label}</Text>
    </TouchableOpacity>
  );
};

const QuickShortcuts: React.FC = () => {
    const navigation=useNavigation();
    
  return (
    <View style={styles.container}>
      <ShortcutItem
        label="Add Appointment"
        icon={IMAGES.appointment}
        onPress={() => {navigation.navigate('AddAppointment')}}
      />

      <ShortcutItem
        label="Appointments"
        icon={IMAGES.appointment}
        onPress={() => {navigation.navigate('Appointment')}}

      />

      <ShortcutItem
        label="Billing"
        icon={IMAGES.appointment}

        onPress={() => {}}
      />
    </View>
  );
};

export default QuickShortcuts;
const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 12,
  },

  item: {
    alignItems: "center",
    width: "30%", // exactly 3 items per row
  },

  iconWrapper: {
    height: 56,
    width: 56,
    borderRadius: 16,
    backgroundColor: "#afcef7ff",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 6,
  },

  icon: {
    height: 28,
    width: 28,
    resizeMode: "contain",
  },

  label: {
    fontSize: 13,
    color: "#374151",
    fontWeight: "500",
    textAlign: "center",
  },
});
