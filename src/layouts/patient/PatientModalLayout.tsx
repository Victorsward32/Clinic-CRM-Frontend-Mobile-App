import {
  StyleSheet,
  Text,
  TextInput,
  View,
  Pressable,
  Alert,
} from "react-native";
import React, { useState } from "react";
import Button from "../../components/button/Button";
import { SafeAreaProvider } from "react-native-safe-area-context";

interface PatientForm {
  name: string;
  age: string;
  address: string;
  gender: "Male" | "Female" | "Other" | "";
  weight: string;
  height: string;
}

const PatientModalLayout: React.FC = () => {
  const [patient, setPatient] = useState<PatientForm>({
    name: "",
    age: "",
    address: "",
    gender: "",
    weight: "",
    height: "",
  });

  const handleChange = <K extends keyof PatientForm>(
    key: K,
    value: PatientForm[K]
  ) => {
    setPatient(prev => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleSubmit = () => {
    const age = Number(patient.age);

    if (!patient.name || !patient.gender) {
      Alert.alert("Validation Error", "Name and Gender are required");
      return;
    }

    if (isNaN(age) || age <= 0 || age > 100) {
      Alert.alert("Validation Error", "Age must be between 1 and 100");
      return;
    }

    const payload = {
      ...patient,
      age,
      weight: Number(patient.weight),
      height: Number(patient.height),
    };

    console.log("Patient Data:", payload);
    Alert.alert("Success", "Patient added successfully");
  };

  return (
    <SafeAreaProvider style={styles.main_container}>
      <View style={styles.content_container}>
        <Text style={styles.label}>Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter name"
          value={patient.name}
          onChangeText={text => handleChange("name", text)}
        />

        <Text style={styles.label}>Age</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          placeholder="Enter age"
          value={patient.age}
          onChangeText={text => handleChange("age", text)}
        />

        <Text style={styles.label}>Address</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter address"
          value={patient.address}
          onChangeText={text => handleChange("address", text)}
        />

        <Text style={styles.label}>Gender</Text>
        <View style={styles.radioGroup}>
          {(["Male", "Female", "Other"] as const).map(item => (
            <Pressable
              key={item}
              style={styles.radioItem}
              onPress={() => handleChange("gender", item)}
            >
              <View
                style={[
                  styles.radioOuter,
                  patient.gender === item && styles.radioOuterActive,
                ]}
              >
                {patient.gender === item && (
                  <View style={styles.radioInner} />
                )}
              </View>
              <Text style={styles.radioText}>{item}</Text>
            </Pressable>
          ))}
        </View>

        <Text style={styles.label}>Weight (kg)</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          placeholder="Enter weight"
          value={patient.weight}
          onChangeText={text => handleChange("weight", text)}
        />

        <Text style={styles.label}>Height (cm)</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          placeholder="Enter height"
          value={patient.height}
          onChangeText={text => handleChange("height", text)}
        />
      </View>

      <View style={styles.button_container}>
        <Button
          title="Cancel"
          variant="secondary"
          onPress={() =>
            setPatient({
              name: "",
              age: "",
              address: "",
              gender: "",
              weight: "",
              height: "",
            })
          }
        />
        <Button title="Add Patient" onPress={handleSubmit} />
      </View>
    </SafeAreaProvider>
  );
};

export default PatientModalLayout;
const styles = StyleSheet.create({
  main_container: {
    flex: 1,
    padding: 20,
    justifyContent: "space-between",
    backgroundColor: "#fff",
  },
  content_container: {
    gap: 10,
  },
  label: {
    fontWeight: "600",
    marginTop: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
  },
  radioGroup: {
    flexDirection: "row",
    gap: 20,
    marginVertical: 10,
  },
  radioItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#999",
    justifyContent: "center",
    alignItems: "center",
  },
  radioOuterActive: {
    borderColor: "#007AFF",
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#007AFF",
  },
  radioText: {
    fontSize: 14,
  },
  button_container: {
    flexDirection: "row",
    justifyContent:'space-between',
    gap: 16,
    marginTop: 20,
  },
});
