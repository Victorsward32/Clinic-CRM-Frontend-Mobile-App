import { Alert, Modal, StyleSheet, Text, View } from 'react-native';
import React, { useState } from 'react';
import Header from '../../components/header/Header';
import { IMAGES } from '../../utils/constants/ImageConstants';
import FloatingButton from '../../components/button/FloatingButton';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import PatientModalLlayout from '../../layouts/patient/PatientModalLayout';
import UserList from '../../components/userList/UserList';
import SearchBar from '../../components/search/SearchBar';

const PatientScreen = () => {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [search,setSearch]=useState<string|null|"">("")

  const toggleModal = () => {
    setIsModalOpen(prev => !prev);
  };

  return (
    <SafeAreaProvider>
      <Header
        title="Patient"
        leftIcon={IMAGES.Profile}
        onLeftPress={() => console.log("Profile")}
      />

      <View style={styles.main_container} >
        <SearchBar placeholder='search patient name'  onChangeText={setSearch} value={search} />
<UserList title={"Sumit Jadhav"} subtitle={"+91-9029118331"} image="" />
                        <UserList title={"Sumit Jadhav"} subtitle={"+91-9029118331"} image="" />
                        <UserList title={"Sumit Jadhav"} subtitle={"+91-9029118331"} image="" />
                        <UserList title={"Sumit Jadhav"} subtitle={"+91-9029118331"} image="" />
                      
      </View>

     
      <FloatingButton onPress={toggleModal} />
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
  main_container:{
    flex:1,
    padding:20
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  emptyContainer:{
    height:'20%',
  },
  modalContent:{
    flex:1,
    width:'100%',
    backgroundColor:'white'
  }
});
