import { useState } from "react";
import { Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context"
import Header from "../../components/header/Header";
import { IMAGES } from "../../utils/constants/ImageConstants";
import ProfileRow from "../../components/profileRow/ProfileRow";
import PasswordChange from "../../components/passwordChange/PasswordChange";
import { launchImageLibrary } from "react-native-image-picker";

const ProfileScreen: React.FC = () => {
    const [isEdit, setIsEdit] = useState<boolean>(false);
  const [profileImage, setProfileImage] = useState<any>(IMAGES?.useProfile);

    const [form, setIsForm] = useState({
        name: "Dr. Ramesh Sharma",
        email: "ramesh@gmail.com",
        mobile: "+91 98765 43210",
    })
    const [password, setPassword] = useState({
        oldPassword: "",
        newPassword: "",
        confirmPassword: "",
    });

      const pickImage = async () => {
    if (!isEdit) return;

    const result = await launchImageLibrary({
      mediaType: "photo",
      quality: 0.7,
    });

    if (result.assets && result.assets[0]) {
      setProfileImage({ uri: result.assets[0].uri });
    }
  };
    return (
        <SafeAreaProvider style={styles.container}>
            <Header title="Profile" />
            <ScrollView showsHorizontalScrollIndicator={false} contentContainerStyle={styles.scrollcontainer} >
                {/* Profile picture and name Card */}
                <View style={styles.profileCard}>
                    <TouchableOpacity style={styles.editBtn} onPress={() => setIsEdit(!isEdit)} >
                        <Text style={styles.editText}>{isEdit ? "Save" : "Edit"}</Text>
                    </TouchableOpacity>
                    <TouchableOpacity activeOpacity={0.8} onPress={pickImage}>
                        <Image style={styles.profilePic} source={profileImage} />
                    </TouchableOpacity>
                    {isEdit ? (
                        <TextInput
                            value={form.name}
                            onChangeText={(text) => setIsForm({ ...form, name: text })}
                            style={styles.inputName}
                        />
                    ) : (
                        <Text style={styles.name}>{form.name}</Text>
                    )}
                    <Text style={styles.role}>Clinic Administrator</Text>
                </View>

                <ProfileRow label="Email"
                    value={form.email}
                    iseditable={isEdit}
                    onChange={() => { }}
                />
                <ProfileRow label="Mobile"
                    value={form.mobile}
                    iseditable={isEdit}
                    onChange={() => { }}
                />

                {isEdit && (
                    <>
                        <PasswordChange
                            placeholder="Old Password"
                            label='Old Password'
                            value={password.oldPassword}
                            onChange={(text) => setPassword({ ...password, oldPassword: text })}
                        />

                        <PasswordChange
                            placeholder="New Password"
                            label='New Password'
                            value={password.newPassword}
                            onChange={(text) => setPassword({ ...password, newPassword: text })}
                        />
                        <PasswordChange
                            placeholder="Confirm Password"
                            value={password.confirmPassword}
                            label='Confirm Password'
                            onChange={(text) =>
                                setPassword({ ...password, confirmPassword: text })
                            }
                        />
                    </>


                )}

            <Text style={{textAlign:'center',marginBottom:20}}> Version 1.0.1</Text>

            </ScrollView>

        </SafeAreaProvider>
    )
}

export default ProfileScreen;

const styles = StyleSheet.create({
    container: {
        flex:1
    },
    scrollcontainer: {
        paddingHorizontal: 20,

    },
    profileCard: {
        borderRadius: 16,
        paddingHorizontal: 16,
        paddingVertical: 6,
        backgroundColor: 'white',
        alignItems: 'center',
        elevation: 4,
        marginTop: 20,
        marginBottom: 20
    },
    editBtn: {
        backgroundColor: '#2563EB',
        paddingHorizontal: 16,
        paddingVertical: 6,
        position: 'absolute',
        top: 16,
        right: 16,
        borderRadius: 20
    },
    editText: {
        color: 'white',
        fontWeight: 500,
        fontSize: 14,

    },
    profilePic: {
        width: 120,
        height: 120,
        borderWidth: 3,
        borderRadius: 100,
        borderColor: "#2563EB",
    },
    inputName: {
        fontSize: 20,
        fontWeight: "700",
        borderBottomWidth: 1,
        borderColor: "#CBD5E1",
        color: "#0F172A",
    },
    role: {
        fontSize: 14,
        color: "#64748B",
    },
    name: {
        fontSize: 20,
        fontWeight: "700",
        color: "#0F172A",
    },

})