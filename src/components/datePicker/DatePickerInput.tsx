import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
  Image,
} from "react-native";
import DateTimePicker, {
  DateTimePickerEvent,
} from "@react-native-community/datetimepicker";
import { IMAGES } from "../../utils/constants/ImageConstants";

interface DatePickerInputTypes {
  value?: Date | null;
  onChange?: (date: Date) => void;
  placeholder?: string;
}

const DatePickerInput: React.FC<DatePickerInputTypes> = ({
  value = null,
  onChange,
  placeholder = "Follow-up Date",
}) => {
  const [showPicker, setShowPicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(value);

  const handleChange = (_event: DateTimePickerEvent, date?: Date) => {
    setShowPicker(false);

    if (date) {
      setSelectedDate(date);
      onChange?.(date);
    }
  };

  const formattedDate = selectedDate
    ? selectedDate.toLocaleDateString()
    : placeholder;

  return (
    <View>
      <TouchableOpacity
        style={styles.container}
        activeOpacity={0.7}
        onPress={() => setShowPicker(true)}
      >
        <Text
          style={[
            styles.text,
            !selectedDate && styles.placeholderText,
          ]}
        >
          {formattedDate}
        </Text>

        {/* <Icon name="calendar-outline" size={20} color="#6B7280" /> */}
        <Image source={IMAGES.appointment} style={styles.icon} />
      </TouchableOpacity>

      {showPicker && (
        <DateTimePicker
          value={selectedDate ?? new Date()}
          mode="date"
          display={Platform.OS === "ios" ? "inline" : "default"}
          onChange={handleChange}
        />
      )}
    </View>
  );
};

export default DatePickerInput;
const styles = StyleSheet.create({
  container: {
    height: 48,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 8,
    paddingHorizontal: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#FFFFFF",
  },
  text: {
    fontSize: 14,
    color: "#111827",
  },
  placeholderText: {
    color: "#9CA3AF",
  },
  icon:{
    height:30,
    width:30,
    resizeMode:'contain'
  }
});

