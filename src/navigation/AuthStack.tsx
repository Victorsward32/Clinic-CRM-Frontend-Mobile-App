import { createNativeStackNavigator } from "@react-navigation/native-stack"
import LoginScreen from "../screens/auth/login/LoginScreen"
import RegisterScreen from "../screens/auth/register/RegisterScreen"
import ForgotPasswordScreen from "../screens/auth/forgetpassword/ForgetPasswordScreen"
import { AuthStackParamList } from "./Types"

const Stack= createNativeStackNavigator<AuthStackParamList>()

const AuthStack: React.FC =()=>{
    return(
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Login" component={LoginScreen}/>
            <Stack.Screen name="Register" component={RegisterScreen}/>
            <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen}/>

        </Stack.Navigator>
    )
}

export default AuthStack