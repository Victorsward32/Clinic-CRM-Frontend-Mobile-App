import { StyleSheet, Text, TouchableOpacity, View } from "react-native"

interface DoseInputTypes {
    label: string,
    active: number,
    onPress: () => void
}

const DoseButton: React.FC<DoseInputTypes> = ({
    label,
    active,
    onPress
}) => {
    return (
        <TouchableOpacity
            onPress={onPress}
            style={[
                styles.doseBtn,
                { backgroundColor: active ? "#4CAF50" : "#E0E0E0" },
            ]}
        >
            <Text style={{ color: active ? "#fff" : "#000" }}>{label}</Text>
        </TouchableOpacity>
    )
}
export default DoseButton;
const styles = StyleSheet.create({
    doseBtn: {
        width: 40,
        height: 40,
        borderRadius: 20,
        alignItems: "center",
        justifyContent: "center",
    },
})