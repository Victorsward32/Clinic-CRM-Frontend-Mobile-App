import { StyleSheet, Text, TextInput, View } from "react-native"

interface profileRowTypes {
    label:string,
    value:string,
    iseditable?:boolean,
    onChange:(text:string)=> void
}

const ProfileRow : React.FC <profileRowTypes> =({
    label,
    value,
    iseditable=false,
    onChange
})=>{
    return(
        <View style={styles.row} >
            <Text style={styles.label} >{label}</Text>
            {iseditable ? (
                <TextInput 
                value={value}
                onChangeText={onChange}
                style={styles.input}
                />
            ):(
 <Text style={styles.value}>{value}</Text>
            ) }

        </View>

    )
}

export default ProfileRow;

const styles = StyleSheet.create({
row:{
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    elevation: 3,
},
label:{
    fontSize:14,
    fontWeight:500,
    color:"#64748B"
},
 input: {
    borderBottomWidth: 1,
    borderColor: "#CBD5E1",
    fontSize: 16,
    color: "#0F172A",
  },
   value: {
    fontSize: 16,
    fontWeight:500,
    color: "#0F172A",
  },
})