import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import React, { useState } from "react";
import Header from "../../components/header/Header";
import { IMAGES } from "../../utils/constants/ImageConstants";
import { SafeAreaProvider } from "react-native-safe-area-context";
import UserList from "../../components/userList/UserList";
import Button from "../../components/button/Button";

const VisitScreen: React.FC = () => {
  const [symptoms, setSymptoms] = useState("");

  return (
    <SafeAreaProvider style={{ flex: 1 }}>
      <Header
        title="Visit"
        leftIcon={IMAGES.Profile}
      />

      <ScrollView
        style={styles.content_container}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Patient Details</Text>

        <UserList
          title="Sumit Jadhav"
          subtitle="ID: 695d8876635a0da3395e8a81"
        />

        <Text style={styles.title}>Visit Information</Text>

        <View style={styles.fieldContainer}>
          <Text style={styles.subtitle}>Symptoms</Text>
          <TextInput
            style={styles.input}
            multiline
            numberOfLines={4}
            maxLength={200}
            placeholder="Enter patient symptoms..."
            value={symptoms}
            onChangeText={setSymptoms}
            textAlignVertical="top"
          />
          <Text style={styles.subtitle}>Diagonose</Text>
          <TextInput
            style={styles.input}
            multiline
            numberOfLines={4}
            maxLength={200}
            placeholder="Enter patient symptoms..."
            value={symptoms}
            onChangeText={setSymptoms}
            textAlignVertical="top"
          />
          <Text style={styles.subtitle}>Prescription</Text>
          <TextInput
            style={styles.input}
            multiline
            numberOfLines={4}
            maxLength={200}
            placeholder="Enter patient symptoms..."
            value={symptoms}
            onChangeText={setSymptoms}
            textAlignVertical="top"
          />

         
        </View>
      </ScrollView>
       <View style={styles.button_container}>
            <Button 
            title="save"
            variant="secondary"
            />
            <Button 
            title="Complete Visit"
            style={{flex:1, marginStart:20,}}
            />
          </View>
    </SafeAreaProvider>
  );
};

export default VisitScreen;
const styles = StyleSheet.create({
  content_container: {
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
  title: {
    fontWeight: "700",
    fontSize: 22,
    marginBottom: 10,
  },
  subtitle: {
    fontWeight: "600",
    fontSize: 16,
    marginBottom: 6,
  },
  fieldContainer: {
    marginBottom: 20,
  },
  input: {
    backgroundColor: "#fff",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 12,
    minHeight: 100,
    fontSize: 14,
  },
  button_container:{
    flexDirection:'row',
    justifyContent:'space-between',
    paddingVertical:20
  }
});
