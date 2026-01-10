import { ScrollView, StyleSheet, Text } from "react-native"
import { SafeAreaProvider } from "react-native-safe-area-context"
import Header from "../../components/header/Header"
import DashboardSection from "../../layouts/dashboard/DashboardSectionLayout"
import TodaysSummary from "../../layouts/dashboard/TodaysSummary"
import QuickShorcuts from "../../layouts/dashboard/QuickShortCuts"
import QueueList from "../../layouts/dashboard/QueueList"

const Dashboard: React.FC = () => {
    const mockQueue = [
        { id: "1", title: "Sumit Jadhav", subtitle: "+91-9029118331" },
        { id: "2", title: "Sakshi Jadhav", subtitle: "+91-9029118331" },
        { id: "3", title: "Diksha Jadhav", subtitle: "+91-9029118331" },
    ]
    return (
        <SafeAreaProvider style={styles.contianer}>
            <ScrollView style={styles.scrollViewContainer} showsHorizontalScrollIndicator={false}>
                <DashboardSection title="Today's Summary">
                    <TodaysSummary />
                </DashboardSection>
                <DashboardSection title="Quick Shortcuts">
                    <QuickShorcuts />
                </DashboardSection>
                <DashboardSection title="Current Queue">
                    <QueueList data={mockQueue} />
                </DashboardSection>

                <DashboardSection title="Appointment Queue">
                    <QueueList data={mockQueue} />
                </DashboardSection>

            </ScrollView>
        </SafeAreaProvider>
    )
}

export default Dashboard
const styles = StyleSheet.create({
    contianer: {

    },
    scrollViewContainer: {
        paddingHorizontal: 20
    }
})