import { FlatList, StyleSheet, Text, View } from "react-native";
import CurrentPatientCard from "../../components/currentPatientCard/CurrentPatientCard";
import { DUMMY_QUEUE_DATA } from "../../utils/StaticData";
import UserList from "../../components/userList/UserList";
import { IMAGES } from "../../utils/constants/ImageConstants";

interface QueueItem {
  _id: string;
  tokenNumber: number;
  status: string;
  patient: {
    name: string;
    phone?: string;
    profileImage?: string;
  };
}

const QueueLayout: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Current Patient</Text>

      <CurrentPatientCard
        name="Sumit Patel"
        token="1"
        mobileNo="+91 9029118331"
        status="INPROCESS"
        button={true}
        image={IMAGES.useProfile}
      />

      <Text style={styles.title}>Queue</Text>

      <FlatList<QueueItem>
        data={DUMMY_QUEUE_DATA}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <UserList
            title={item.patient.name}
            subtitle={`Token No:- ${item.tokenNumber ?? "N/A"}`}
            image={item.patient.profileImage}
          />
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        style={styles.list}
      />
    </View>
  );
};

export default QueueLayout;

const styles = StyleSheet.create({
  container: {
    flex: 1,              
    gap: 10,
  },
  title: {
    fontSize: 24,
    color: "black",
    fontWeight: "700",
  },
  list: {
    flex: 1,               
  },
  listContent: {
    paddingBottom: 20,     
  },
});
