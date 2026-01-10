import React from "react";
import { StyleSheet, Text, View, Image } from "react-native";

interface DashboardCardProps {
  title: string;
  value: string | number;
  icon?: any; // require(...) or { uri }
  accentColor?: string;
}

const DashboardCard: React.FC<DashboardCardProps> = ({
  title,
  value,
  icon,
  accentColor = "#2563EB", 
}) => {
  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <Text style={styles.title}>{title}</Text>
        {icon && (
          <View style={[styles.iconWrapper, { backgroundColor: accentColor + "15" }]}>
            <Image source={icon} style={[styles.icon, { tintColor: accentColor }]} />
          </View>
        )}
      </View>

      <Text style={[styles.value, { color: accentColor }]}>
        {value}
      </Text>
    </View>
  );
};

export default DashboardCard;
const styles = StyleSheet.create({
  card: {
    flexBasis: "48%",            // 2 cards per row
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 16,
    marginVertical: 8,

    borderWidth: 1,
    borderColor: "#E5E7EB",

    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },

  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  title: {
    fontSize: 14,
    color: "#6B7280",
    fontWeight: "500",
  },

  value: {
    fontSize: 28,
    fontWeight: "700",
    marginTop: 12,
  },

  iconWrapper: {
    height: 36,
    width: 36,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },

  icon: {
    height: 20,
    width: 20,
  },
});

