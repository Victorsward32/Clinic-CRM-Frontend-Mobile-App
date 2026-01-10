import React, { useState } from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import SearchBar from "../../components/search/SearchBar";
import { IMAGES } from "../../utils/constants/ImageConstants";
import UserList from "../../components/userList/UserList";

interface Patient {
  _id: string;
  name: string;
  phone: string;
  profileImage?: string;
}

interface PatientListLayoutTypes {
  list: Patient[];
}

const PatientListLayout: React.FC<PatientListLayoutTypes> = ({ list }) => {
  const [search, setSearch] = useState<string | null | "">("")

  return (
    <View>
    <SearchBar placeholder='search patient name' onChangeText={setSearch} value={search} />
        
      {list.map((patient) => (
        <View key={patient._id} style={styles.row}>
          <UserList image={  patient.profileImage
                ?  patient.profileImage
                : IMAGES.Profile} 
                title={patient.name}
                subtitle={patient.phone}
                onPress={()=>{console.log("ProfileScreen clicked")}}
                /> 
        </View>
      ))}
    </View>
  );
};

export default PatientListLayout;
const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: 12,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
  },
  phone: {
    fontSize: 14,
    color: "#6B7280",
  },
});
