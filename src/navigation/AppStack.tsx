import { createNativeStackNavigator } from "@react-navigation/native-stack"
import TabNavigation from "./TabNavigation"
import AddAppointment from "../screens/appointment/AddAppointmentScreen"
import Appointment from "../screens/appointment/Appointment"

const Stack= createNativeStackNavigator()

const AppStack: React.FC =()=>{
    return(
        <Stack.Navigator screenOptions={{headerShown:false}}>
            <Stack.Screen name="Tabs" component={TabNavigation}/>
            <Stack.Screen name="AddAppointment" component={AddAppointment}/>
            <Stack.Screen name="Appointment" component={Appointment}/>
        </Stack.Navigator>
    )
}

export default AppStack