import React from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import Button from "../../../components/button/Button";

const RegisterScreen = () => {
  return (
    <SafeAreaProvider style={styles.loginContainer}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={styles.content}>
          <Text style={styles.title}>Welcome to Clinic CRM</Text>
          <Text style={styles.subtitle}>
            Sign in to continue
          </Text>

          <View style={styles.form}>
            <TextInput
              placeholder="Name"
              keyboardType="email-address"
              autoCapitalize="none"
              style={styles.input}
              placeholderTextColor={'black'}
            />
            <TextInput
              placeholder="Email"
              keyboardType="email-address"
              autoCapitalize="none"
              style={styles.input}
              placeholderTextColor={'black'}
            />
            <TextInput
              placeholder="Role"
              keyboardType="email-address"
              autoCapitalize="none"
              style={styles.input}
              placeholderTextColor={'black'}
            />
            <TextInput
              placeholder="phone Number"
              keyboardType="email-address"
              autoCapitalize="none"
              style={styles.input}
              placeholderTextColor={'black'}
            />

            <TextInput
              placeholder="Password"
              secureTextEntry
              style={styles.input}
              placeholderTextColor={'black'}

            />
            <TextInput
              placeholder="confirm Password"
              secureTextEntry
              style={styles.input}
              placeholderTextColor={'black'}

            />
          </View>

          <Button
            title="Register"
            onPress={() => {}}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaProvider>
  );
};

export default RegisterScreen;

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
    color:'black'
  },
});

