import { StyleSheet, Text } from "react-native"
import { SafeAreaProvider } from "react-native-safe-area-context"

const ForgotPasswordScreen : React.FC =()=>{
    return (
        <SafeAreaProvider >
            <Text>Forgot Password Screen</Text>
        </SafeAreaProvider>
    )
}

export default ForgotPasswordScreen;

const styles=StyleSheet.create({

})