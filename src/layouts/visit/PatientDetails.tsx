import React from "react";
import { StyleSheet, Text, View } from "react-native";
import CurrentPatientCard from "../../components/currentPatientCard/CurrentPatientCard";
import { IMAGES } from "../../utils/constants/ImageConstants";

interface PatientDetailsTypes {}

const PatientDetails: React.FC<PatientDetailsTypes> = () => {
    const InfoItem = ({ label, value }: { label: string; value: string }) => {
  return (
    <View style={styles.infoBox}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
};

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Patient Details</Text>

      <CurrentPatientCard
        name="Virat Kohli"
        mobileNo="+91 9029118331"
        image={IMAGES.useProfile}
        button={false}
      >
        <View style={styles.grid}>
          <InfoItem label="Age" value="32 yrs" />
          <InfoItem label="Weight" value="78 kg" />
          <InfoItem label="Gender" value="Male" />
          <InfoItem label="Blood Group" value="O+" />
        </View>
      </CurrentPatientCard>
    </View>
  );
};

export default PatientDetails;
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  title: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 12,
    color: "#111827",
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginTop: 10,
  },

  infoBox: {
    width: "48%", 
    backgroundColor: "#F3F4F6",
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginBottom: 12,
  },

  infoLabel: {
    fontSize: 12,
    color: "#6B7280",
    fontWeight: "500",
  },

  infoValue: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
    marginTop: 2,
  },
});
