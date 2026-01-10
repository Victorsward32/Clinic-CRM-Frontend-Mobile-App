import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  TouchableOpacity,
} from "react-native";
import PrescriptionInput, { PrescriptionData } from "../../components/prescriptionInput/PrescriptionInput";
import DatePickerInput from "../../components/datePicker/DatePickerInput";


 const createEmptyPrescription = (): PrescriptionData => ({
    id:Date.now().toString()+Math.random().toString(),
  medicineName: "",
  dose: "",
  schedule: {
    morning: 0,
    afternoon: 0,
    evening: 0,
    night: 0,
  },
  duration: "",
  foodTiming: "After Food",
});


interface VisitInformationProps {
  onChange: (data: VisitData) => void;
}

export interface VisitData {
  symptoms: string;
  diagnosis: string;
  visitDate: Date | null;
  prescriptions: PrescriptionData[];
}

const VisitInformation: React.FC<VisitInformationProps> = ({ onChange }) => {
  const [symptoms, setSymptoms] = useState("");
  const [diagnosis, setDiagnosis] = useState("");
  const [visitDate, setVisitDate] = useState<Date | null>(null);
  const [prescriptions, setPrescriptions] = useState<PrescriptionData[]>([
    createEmptyPrescription(),
  ]);
 

  /** Push data to parent whenever something changes */
  useEffect(() => {
    onChange({
      symptoms,
      diagnosis,
      visitDate,
      prescriptions,
    });
  }, [symptoms, diagnosis, visitDate, prescriptions]);

  const addPrescription = () => {
    setPrescriptions((prev) => [...prev, createEmptyPrescription()]);
  };

  const removePrescription = (index: number) => {
  setPrescriptions(prev => prev.filter((_, i) => i !== index));
};


  const updatePrescription = (
    index: number,
    data: PrescriptionData
  ) => {
    setPrescriptions((prev) => {
      const updated = [...prev];
      updated[index] = data;
      return updated;
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Visit Information</Text>

      {/* Symptoms */}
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

      {/* Diagnosis */}
      <Text style={styles.subtitle}>Diagnosis</Text>
      <TextInput
        style={styles.input}
        multiline
        numberOfLines={4}
        maxLength={200}
        placeholder="Enter diagnosis..."
        value={diagnosis}
        onChangeText={setDiagnosis}
        textAlignVertical="top"
      />

      {/* Prescriptions */}
      <Text style={styles.subtitle}>Prescription</Text>

      {prescriptions.map((item, index) => (
  <View key={item?.id} style={styles.prescriptionBox}>
    <PrescriptionInput
      onChange={(data) => updatePrescription(index, data)}
    />

    {prescriptions.length > 1 && (
      <TouchableOpacity
        onPress={() => removePrescription(index)}
        style={styles.removeButton}
      >
        <Text style={styles.removeButtonText}>Remove</Text>
      </TouchableOpacity>
    )}
  </View>
))}
      <TouchableOpacity
        style={styles.addButton}
        onPress={addPrescription}
      >
        <Text style={styles.addButtonText}>+ Add Prescription</Text>
      </TouchableOpacity>

      {/* Visit Date */}
      <Text style={styles.subtitle}>Visit Date</Text>
      <DatePickerInput onChange={setVisitDate} />
      
    </View>
  );
};

export default VisitInformation;
const styles = StyleSheet.create({
  container: {
    gap: 12,
    paddingBottom: 20,
  },

  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 4,
  },

  subtitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#374151",
    marginTop: 6,
  },

  input: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 10,
    padding: 12,
    minHeight: 80,
    color: "#111827",
    backgroundColor: "#fff",
  },

  prescriptionBox: {
    marginTop: 8,
  },

  addButton: {
    marginTop: 10,
    paddingVertical: 10,
    alignItems: "center",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#2563EB",
  },

  addButtonText: {
    color: "#2563EB",
    fontWeight: "700",
    fontSize: 14,
  },
  removeButton: {
  marginTop: 6,
  alignSelf: "flex-end",
  borderWidth:1,
  padding:10,
  width:'100%',
  borderRadius:12,
borderColor:'#DC2626'
},

removeButtonText: {
  color: "#DC2626",
  fontSize: 13,
  fontWeight: "600",
  textAlign:'center'
},
});

