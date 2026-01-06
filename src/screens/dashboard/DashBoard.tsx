import { ScrollView, StyleSheet, Text, View } from "react-native"
import { SafeAreaProvider } from "react-native-safe-area-context"
import Header from "../../components/header/Header"
import { IMAGES } from "../../utils/constants/ImageConstants"
import Button from "../../components/button/Button"
import FloatingButton from "../../components/button/FloatingButton"
import DashBoardCard from "../../components/dashboardCard/DashboardCard"
import UserList from "../../components/userList/UserList"

function Dashboard() {
    return (
        <SafeAreaProvider style={styles.dashboardContainer}>
            <Header
                title="Dashboard"
                leftIcon={IMAGES.Profile}
                rightIcon={IMAGES.Bell}
                onLeftPress={() => console.log("Profile")}
                onRightPress={() => console.log("Notifications")}
            />
            <View style={styles.mainContainer}>
                <ScrollView>
                    <Text style={styles.title}>Today's Summary</Text>
                    <View style={styles.summary_container}>
                        <View style={styles.summaryGrid}>
                            <DashBoardCard title="Today's Patients" count="0" />
                            <DashBoardCard title="Completed" count="0" image="" />
                        </View>
                        <View style={styles.summaryGrid}>
                            <DashBoardCard title="Total Remaining" count="0" image="" />
                            <DashBoardCard title="Walking" count="12" image="" />
                        </View>
                    </View>
                    <Text style={styles.title}>Current Queue</Text>
                    <View style={styles.summary_container}>
                        <UserList title={"Sumit Jadhav"} subtitle={"+91-9029118331"} image="" />
                        <UserList title={"Sumit Jadhav"} subtitle={"+91-9029118331"} image="" />
                        <UserList title={"Sumit Jadhav"} subtitle={"+91-9029118331"} image="" />
                        <UserList title={"Sumit Jadhav"} subtitle={"+91-9029118331"} image="" />
                        <UserList title={"Sumit Jadhav"} subtitle={"+91-9029118331"} image="" />
                        <UserList title={"Sumit Jadhav"} subtitle={"+91-9029118331"} image="" />
                        <UserList title={"Sumit Jadhav"} subtitle={"+91-9029118331"} image="" />
                        <UserList title={"Sumit Jadhav"} subtitle={"+91-9029118331"} image="" />
                        <UserList title={"Sumit Jadhav"} subtitle={"+91-9029118331"} image="" />
                        <UserList title={"Sumit Jadhav"} subtitle={"+91-9029118331"} image="" />
                        <UserList title={"Sumit Jadhav"} subtitle={"+91-9029118331"} image="" />
                        <UserList title={"Sumit Jadhav"} subtitle={"+91-9029118331"} image="" />
                        <UserList title={"Sumit Jadhav"} subtitle={"+91-9029118331"} image="" />
                        <UserList title={"Sumit Jadhav"} subtitle={"+91-9029118331"} image="" />
                    </View>
                </ScrollView>


            </View>

            <FloatingButton onPress={() => console.log("Add new")} />


        </SafeAreaProvider>
    )
}

export default Dashboard

const styles = StyleSheet.create({
    dashboardContainer: {
        flex: 1,
    },
    mainContainer: {
        paddingHorizontal: 24,
        paddingVertical: 16,
        flex: 1

    },
    summary_container: {
    },
    summaryGrid: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 12,


    },
    title: {
        fontSize: 26,
        fontWeight: "600",
        color: "#111827",
        marginBottom: 16
    }

})


{/* 
        <Text>DashBoard</Text>
        <Button title="Register" onPress={() => {}} />
        <Text>DashBoard</Text>

            <View style={{ flexDirection: "row", gap: 12 }}>
  <Button
    title="Cancel"
    variant="secondary"
    onPress={() => {}}
    style={{ flex: 1 }}
  />

  <Button
    title="Schedule Appointment"
    onPress={() => {}}
    style={{ flex: 1 }}
  />
</View>

<FloatingButton onPress={() => console.log("Add new")} />
 */}
