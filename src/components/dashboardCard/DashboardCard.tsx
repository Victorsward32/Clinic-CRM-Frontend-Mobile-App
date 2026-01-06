import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";

interface DashBoardCardProps {
  title: string;
  count: string;
  image?: string;
}

const DashBoardCard: React.FC<DashBoardCardProps> = ({
  title,
  count,
  image,
}) => {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.count}>{count}</Text>
      {/* {image && <Image style={styles.image} source={image}/>} */}
    </View>
  );
};

export default DashBoardCard;
const styles = StyleSheet.create({
  card: {
    flexBasis: "48%",        // 2 cards per row
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    minHeight: 110,          // consistent card height
    marginTop:10,
    marginBottom:10
  },

  title: {
    fontSize: 14,
    color: "#6B7280",
    marginBottom: 8,
  },

  count: {
    fontSize: 24,
    fontWeight: "600",
    color: "#111827",
  },

  image: {
    marginTop: 8,
    height:24,
    width:24
  },
});
