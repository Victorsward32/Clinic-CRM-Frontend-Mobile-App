import { Image, ImageSourcePropType, StyleSheet, Text, View } from "react-native";
import Button from "../button/Button";
import { IMAGES } from "../../utils/constants/ImageConstants";

interface PatientCardTypes {
    name: string;
    token?: string;
    status?: string;
    mobileNo?: string;
    children?: React.ReactNode
    button: boolean,
    image:string
}

const CurrentPatientCard: React.FC<PatientCardTypes> = ({
    name,
    token,
    status,
    mobileNo,
    children,
    button = false,
    image
}) => {
    return (
        <View style={styles.card}>
            <View style={styles.topRow}>
                <Image style={styles.avatar} source={ image|| IMAGES.useProfile} />

                <View style={styles.infoContainer}>
                    <Text style={styles.name}>{name}</Text>

                    {token &&(<View style={styles.metaRow}>
                        <Text style={styles.metaText}>Token:</Text>
                        <Text style={styles.metaValue}>{token}</Text>
                    </View>)}

                   { status && (<View style={styles.metaRow}>
                        <Text style={styles.metaText}>Status:</Text>
                        <Text style={styles.status}>{status}</Text>
                    </View>)}

                  {mobileNo && (  <View style={styles.metaRow}>
                        <Text style={styles.metaText}>Mobile:</Text>
                        <Text style={styles.metaValue}>{mobileNo}</Text>
                    </View>)}
                    {children}
                </View>
            </View>
            {button && (
                <View style={styles.buttonWrapper}>
                    <Button title="Call Next Patient" onPress={() => { }} />
                </View>
            )

            }

        </View>
    );
};



export default CurrentPatientCard;
const styles = StyleSheet.create({
    card: {
        backgroundColor: "#b9d2eeff",
        padding: 16,
        borderRadius: 14,
        gap: 16,
    },

    topRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 16,
    },

    avatar: {
        height: 90,
        width: 90,
        borderRadius: 45,
        borderWidth: 2,
        borderColor: "#9CA3AF",
    },

    infoContainer: {
        flex: 1,
        gap: 6,
    },

    name: {
        fontSize: 20,
        fontWeight: "700",
        color: "#111827",
    },

    metaRow: {
        flexDirection: "row",
        gap: 6,
        alignItems: "center",
    },

    metaText: {
        fontSize: 14,
        fontWeight: "500",
        color: "#374151",
    },

    metaValue: {
        fontSize: 12,
        fontWeight: "600",
        color: "#111827",
    },

    status: {
        fontSize: 15,
        fontWeight: "700",
        color: "#065F46",
    },

    buttonWrapper: {
        marginTop: 8,
    },
});
