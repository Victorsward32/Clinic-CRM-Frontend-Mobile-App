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
import DatePickerInput from "../../components/datePicker/DatePickerInput";
import PrescriptionInput from "../../components/prescriptionInput/PrescriptionInput";
import PatientDetails from "../../layouts/visit/PatientDetails";
import VisitInformation, { VisitData } from "../../layouts/visit/VisitInformation";

const VisitScreen: React.FC = () => {
  const [visitData, setVisitData] = useState<VisitData | null>(null);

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
        <PatientDetails/>
        <VisitInformation onChange={setVisitData} />
       </ScrollView>
      <View style={styles.button_container}>
        <Button
          title="save"
          variant="secondary"
          onPress={() => { }}

        />
        <Button
          title="Complete Visit"
          onPress={() => { }}
          style={{ flex: 1, marginStart: 20, }}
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
  button_container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 20
  }
});
