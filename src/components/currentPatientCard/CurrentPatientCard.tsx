import { StyleSheet, Text, View } from "react-native"
import UserList from "../userList/UserList";
import Button from "../button/Button";
interface patientCardTypes{
name:string,
token:string
}
const CurrentPatientCard : React.FC <patientCardTypes> = ({
    name,token
}) =>{
    return(
        <View style={styles.main_container}>
            <View>
               <UserList title={name} subtitle={`Token no:- ${token}`} image=""/>
               <Button  
               title="Call Next Patient"
               onPress={()=>{}}
               />
            </View>
        </View>
    )
}

export default CurrentPatientCard;

const styles=StyleSheet.create({
main_container:{
    backgroundColor:"#b9d2eeff",
    paddingVertical:20,
    paddingHorizontal:10,
    gap:12,
    borderRadius:12,
},

})