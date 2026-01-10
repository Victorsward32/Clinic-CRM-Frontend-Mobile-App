import { useState } from "react";
import { StyleSheet, TextInput, View,TouchableOpacity,Text } from "react-native"
import DoseButton from "./DoseButton";
import FoodButton from "./FoodButton";

export interface PrescriptionData {
  id?:string,
    medicineName: string,
    dose: string,
    schedule: {
        morning: number,
        afternoon: number,
        evening: number,
        night: number
    };
    duration: string,
    foodTiming: "Before Food" | "After Food"

}

interface PrescriptionInputProps {
    onChange: (data: PrescriptionData) => void
}

const PrescriptionInput: React.FC<PrescriptionInputProps> = ({
    onChange
}) => {

    const [data, setData] = useState<PrescriptionData>({
      id:"",
        medicineName: "",
        dose: "",
        schedule: {
            morning: 0,
            afternoon: 0,
            evening: 0,
            night: 0
        },
        duration: "",
        foodTiming: "After Food"
    })

const toggleSchedule = (key: keyof PrescriptionData["schedule"]) => {
    setData((prev) => ({
      ...prev,
      schedule: {
        ...prev.schedule,
        [key]: prev.schedule[key] ? 0 : 1,
      },
    }));
  };
    return (
        <View style={styles.card}>
            {/* Medicine Name */}
            <TextInput
        placeholder="Medicine Name"
        style={styles.input}
        value={data.medicineName}
        onChangeText={(text) =>
          setData((prev) => ({ ...prev, medicineName: text }))
        }
        placeholderTextColor={'black'}
      />
      {/* Dose */}
      <TextInput
      placeholder="Dose (eg.500gm)"
        placeholderTextColor={'black'}
        style={styles.input}
        value={data?.dose}
        onChangeText={(text)=> 
            setData((prev)=>({...prev,dose:text}))
        }

      />
      {/* Schedule */}
      <View style={styles.row} >
         <DoseButton
          label="M"
          active={data.schedule.morning}
          onPress={() => toggleSchedule("morning")}
        />
        <DoseButton
          label="A"
          active={data.schedule.afternoon}
          onPress={() => toggleSchedule("afternoon")}
        />
        <DoseButton
          label="E"
          active={data.schedule.evening}
          onPress={() => toggleSchedule("evening")}
        />
        <DoseButton
          label="N"
          active={data.schedule.night}
          onPress={() => toggleSchedule("night")}
        />
      </View>

       {/* Duration */}
      <TextInput
        placeholder="Duration (eg. 5 days)"
        style={styles.input}
        value={data.duration}
        onChangeText={(text) =>
          setData((prev) => ({ ...prev, duration: text }))
        }
        placeholderTextColor={'black'}
      />
       {/* Food Timing */}
       <View style={styles.row}>
        <FoodButton
          label="Before Food"
          active={data.foodTiming === "Before Food"}
          onPress={() =>
            setData((prev) => ({ ...prev, foodTiming: "Before Food" }))
          }
        />
        <FoodButton
          label="After Food"
          active={data.foodTiming === "After Food"}
          onPress={() =>
            setData((prev) => ({ ...prev, foodTiming: "After Food" }))
          }
        />
      </View>
        </View>
    )
}

export default PrescriptionInput;
const styles=StyleSheet.create({
card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    gap: 12,
    elevation: 2,
  },
input:{
     borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 44,
    color: "#000",
},
 row: {
    flexDirection: "row",
    gap: 10,
  }
})