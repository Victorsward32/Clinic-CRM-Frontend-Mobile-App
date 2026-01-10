import { Children } from "react"
import { StyleSheet, Text, View } from "react-native"

interface DashBoardSectionTypes{
title:string,
children:React.ReactNode
}

const DashboardSection :React.FC <DashBoardSectionTypes> =({
    title,
    children
})=>{
    return(
        <View style={styles.container}>
            <Text style={styles.title}>{title}</Text>
            {children}
        </View>
    )
}

export default DashboardSection;

const styles= StyleSheet.create({
    container:{
    marginBottom: 24,
    },
    title:{
    fontSize: 24,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 16, 

    }
})