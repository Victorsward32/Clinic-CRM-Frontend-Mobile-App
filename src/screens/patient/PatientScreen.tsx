import { Alert, Modal, StyleSheet, Text, View } from 'react-native';
import React, { useState } from 'react';
import Header from '../../components/header/Header';
import { IMAGES } from '../../utils/constants/ImageConstants';
import FloatingButton from '../../components/button/FloatingButton';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import PatientModalLlayout from '../../layouts/patient/PatientModalLayout';
import UserList from '../../components/userList/UserList';
import SearchBar from '../../components/search/SearchBar';
import DatePickerInput from '../../components/datePicker/DatePickerInput';
import PatientListLayout from '../../layouts/patient/PatientListLayout';
import { DUMMY_PATIENTS } from '../../utils/StaticData';

const PatientScreen = () => {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const toggleModal = () => {
    setIsModalOpen(prev => !prev);
  };

  return (
    <SafeAreaProvider>


      <View style={styles.main_container} >
        <PatientListLayout list={DUMMY_PATIENTS}  />

      </View>



      <FloatingButton onPress={toggleModal} image={IMAGES.addPatient} />
      <Modal
        animationType="slide"
        transparent
        visible={isModalOpen}
        onRequestClose={() => {
          // Alert.alert('Modal has been closed.');
          setIsModalOpen(false);
        }}
      >
        <View style={styles.modalContainer}>
          <View style={styles.emptyContainer}>
          </View>
          <View style={styles.modalContent}>
            <PatientModalLlayout />
          </View>
        </View>
      </Modal>

    </SafeAreaProvider>
  );
};

export default PatientScreen;

const styles = StyleSheet.create({
  main_container: {
    flex: 1,
    padding: 20
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  emptyContainer: {
    height: '20%',
  },
  modalContent: {
    flex: 1,
    width: '100%',
    backgroundColor: 'white'
  }
});
