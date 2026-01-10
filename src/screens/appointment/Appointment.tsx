import { StyleSheet, Text } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context"

const Appointment: React.FC =()=>{
    return(
        <SafeAreaProvider style={styles.container}>
            <Text>Appointment</Text>
        </SafeAreaProvider>
    )
}
export default Appointment;
const styles= StyleSheet.create({
container:{

}
})