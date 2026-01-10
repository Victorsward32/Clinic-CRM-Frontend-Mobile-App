import { StyleSheet, Text, TextInput, View } from "react-native"

interface passwordChangeTypes {
    label: string,
    placeholder: string,
    value: string,
    onChange: (text: string) => void,
}
const PasswordChange: React.FC <passwordChangeTypes> = ({
    label,
    placeholder,
    value,
    onChange
}) => {
    return (
        <View style={styles.row}>
            <Text style={styles.label} >{label}</Text>
 <TextInput
    placeholder={placeholder}
    value={value}
    onChangeText={onChange}
    secureTextEntry
    style={styles.passwordInput}
    placeholderTextColor={'black'}
  />
        </View>
    )
}

export default PasswordChange;

const styles = StyleSheet.create({
    row: {
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
        elevation: 3,
    },
    label: {
        fontSize: 14,
        fontWeight: 500,
        color: "#64748B"
    },
     passwordInput: {
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
    color:'black'
  },
   
})

