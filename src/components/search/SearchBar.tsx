import { Image, StyleSheet, TextInput, View } from "react-native"
import { IMAGES } from "../../utils/constants/ImageConstants";


interface SearchBarTypes{
    placeholder:string,
    value:string|""|null,
    onChangeText:(text:string)=> void,
    onClear?:()=>void;

}

const SearchBar: React.FC <SearchBarTypes>=({
    value,
    placeholder,
    onChangeText,
    onClear
})=>{
    return(
        <View style={styles.container}>
            <Image source={IMAGES.search} style={styles.searchIcon}/>
<TextInput
        style={styles.input}
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        placeholderTextColor="#999"
      />
        </View>
    )
}
export default SearchBar;

const styles= StyleSheet.create({
container:{
     flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffffff",
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 44,
    marginBottom: 12,
},
input:{
     flex: 1,
    marginHorizontal: 8,
    fontSize: 14,
    color: "#000",
},
searchIcon:{
    resizeMode:'contain',
    height:24,
    width:24,

}
})