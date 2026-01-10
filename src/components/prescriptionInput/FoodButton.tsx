import { StyleSheet, Text, TouchableOpacity, View } from "react-native"
interface foodButtonTypes {
    label:string,
    active:boolean,
    onPress:()=>void
}

const FoodButton:React.FC <foodButtonTypes> =({
    label,
    active,
    onPress
})=>{
    return(
        <TouchableOpacity onPress={onPress} 
        style={[styles.foodBtn,
            {borderColor: active ? "#4CAF50" : "#999"}]}
        >
            <Text style={{ color: active ? "#4CAF50" : "#000"  }}>{label}</Text>
        </TouchableOpacity>
    )
}

export default FoodButton

const styles= StyleSheet.create({
    foodBtn: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: "center",
  },
})