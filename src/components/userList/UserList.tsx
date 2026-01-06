import React  from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { IMAGES } from "../../utils/constants/ImageConstants";

interface UserListProps{
image:string,
title:string,
subtitle:string
}

const UserList: React.FC<UserListProps> = ({
    image,
    title,
    subtitle
}) =>{
return(
    <View style={styles.list}>
        <Image source={IMAGES.Profile} />
        <View style={styles.content}>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.subtitle}>{subtitle}</Text>

        </View>
    </View>
)
}

export default UserList;

const styles=StyleSheet.create({
list:{
    height:60,
    borderWidth:0.4,
    marginBottom:10,
    flexDirection:'row',
    justifyContent:'flex-start',
    alignItems:'center',
    paddingHorizontal:20,
    borderRadius:12,
     borderColor: "#E5E7EB",
     backgroundColor: "#fff",

},
content:{
    paddingHorizontal:20,
},
title:{
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
},
subtitle:{
    fontSize: 14,
    fontWeight: "600",
    color: "#6B7280",
}


})