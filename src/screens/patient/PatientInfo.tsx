import { ScrollView, StyleSheet, Text } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context"

const PatientInfo : React.FC =()=>{
    return (
        <SafeAreaProvider style={styles.container} >
            <ScrollView showsHorizontalScrollIndicator={false}> 
                <Text> Patient Info</Text>

            </ScrollView>
        </SafeAreaProvider>
    )
}

export default PatientInfo;
const styles = StyleSheet.create({
    container:{

    }
})