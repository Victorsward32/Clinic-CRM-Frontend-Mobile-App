import { StyleSheet, Text } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context"

const AddAppointment: React.FC =()=>{
    return(
        <SafeAreaProvider style={styles.container}>
            <Text>Add Appointment</Text>
        </SafeAreaProvider>
    )
}
export default AddAppointment;

const styles= StyleSheet.create({
container:{

}
})