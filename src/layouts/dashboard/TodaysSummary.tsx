import { StyleSheet, View } from "react-native"
import DashboardCard from "../../components/dashboardCard/DashboardCard";

interface TodaysSummaryTypes {

}
const TodaysSummary: React.FC<TodaysSummaryTypes> = () => {
    return (
        <View style={style.container}>
            <DashboardCard title="Patients" value="124"accentColor="#2c2c2cff" />
            <DashboardCard title="Appointments" value="18" accentColor="#2c2c2cff" />
            <DashboardCard title="Revenue" value="₹45,000" accentColor="#2c2c2cff" />
            <DashboardCard title="Pending Bills" value="6" accentColor="#2c2c2cff" />
        </View>
    )
}

export default TodaysSummary;

const style = StyleSheet.create({
    container: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
        alignSelf:'center'
    }
})
