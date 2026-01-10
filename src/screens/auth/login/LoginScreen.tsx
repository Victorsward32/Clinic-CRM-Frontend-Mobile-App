import React, { FC, useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Button from "../../../components/button/Button";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { AuthStackParamList } from "../../../navigation/Types";
import { useNavigation } from "@react-navigation/native";

type LoginScreenNavigationProp =
  NativeStackNavigationProp<AuthStackParamList, "ForgotPassword">;

const LoginScreen: React.FC = () => {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const navigation=useNavigation<LoginScreenNavigationProp>()

  const handleLogin = (): void => {
    // login logic here
    console.log(email, password);
  };

 const goToForgotPassword = () => {
  navigation.navigate("ForgotPassword");
};

const goToRegister = () => {
  navigation.navigate("Register");
};

  return (
    <SafeAreaView style={styles.loginContainer}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={styles.content}>
          <Text style={styles.title}>Welcome to Clinic CRM</Text>
          <Text style={styles.subtitle}>Sign in to continue</Text>

          <View style={styles.form}>
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="Email"
              keyboardType="email-address"
              autoCapitalize="none"
              style={styles.input}
              placeholderTextColor="black"
            />

            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="Password"
              secureTextEntry
              style={styles.input}
              placeholderTextColor="black"
            />
          </View>

          <Button title="Login" onPress={handleLogin} />

          <TouchableOpacity style={styles.forgotContainer} activeOpacity={0.7} onPress={goToForgotPassword}>
            <Text style={styles.forgotText}>Forgot your password?</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.forgotContainer} activeOpacity={0.7} onPress={goToRegister}>
            <Text style={styles.forgotText}>Register</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  loginContainer: {
    flex: 1,
    backgroundColor: "#fff",
  },

  flex: {
    flex: 1,
  },

  content: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: "center",
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 8,
    color: "#111827",
  },

  subtitle: {
    fontSize: 14,
    color: "#6B7280",
    marginBottom: 32,
  },

  form: {
    gap: 16,
    marginBottom: 24,
  },

  input: {
    height: 48,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    color: "black",
  },

  forgotContainer: {
    marginTop: 16,
    alignItems: "center",
  },

  forgotText: {
    color: "#2563EB",
    fontSize: 14,
  },
});

