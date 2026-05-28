import React, { useState } from "react";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

import axios from "axios";

export default function RegisterScreen({
  navigation,
}) {

  // STATES

  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [
    confirmPassword,
    setConfirmPassword,
  ] = useState("");

  const [error, setError] =
    useState("");

  // REGISTER FUNCTION

  const handleRegister = async () => {

    setError("");

    // VALIDATION

    if (
      !name ||
      !email ||
      !password ||
      !confirmPassword
    ) {

      setError(
        "Please fill all fields"
      );

      return;
    }

    // EMAIL VALIDATION

    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {

      setError(
        "Please enter valid email"
      );

      return;
    }

    // PASSWORD LENGTH

    if (password.length < 6) {

      setError(
        "Password must be at least 6 characters"
      );

      return;
    }

    // PASSWORD MATCH

    if (
      password !== confirmPassword
    ) {

      setError(
        "Passwords do not match"
      );

      return;
    }

    try {

      // API CALL

      await axios.post(
        "http://localhost:5000/api/auth/register",
        {
          name,
          email,
          password,
        }
      );

    

      navigation.navigate(
        "Login"
      );

    } catch (error) {

      setError(
        error.response?.data?.message ||
        "Registration Failed"
      );
    }
  };

  return (

    <KeyboardAvoidingView
      style={styles.container}
      behavior={
        Platform.OS === "ios"
          ? "padding"
          : undefined
      }
    >

      <View style={styles.card}>

        {/* LOGO */}

        <Text style={styles.logo}>
          🤖
        </Text>

        {/* TITLE */}

        <Text style={styles.title}>
          Create Account
        </Text>

        <Text style={styles.subtitle}>
          Join AI Chat App
        </Text>

        {/* ERROR MESSAGE */}

        {error ? (

          <View style={styles.errorBox}>

            <Text style={styles.errorText}>
              {error}
            </Text>

          </View>

        ) : null}

        {/* NAME */}

        <TextInput
          placeholder="Full Name"
          placeholderTextColor="#94A3B8"
          style={styles.input}
          value={name}
          onChangeText={(text) => {
            setName(text);
            setError("");
          }}
        />

        {/* EMAIL */}

        <TextInput
          placeholder="Email Address"
          placeholderTextColor="#94A3B8"
          style={styles.input}
          value={email}
          onChangeText={(text) => {
            setEmail(text);
            setError("");
          }}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        {/* PASSWORD */}

        <TextInput
          placeholder="Password"
          placeholderTextColor="#94A3B8"
          secureTextEntry
          style={styles.input}
          value={password}
          onChangeText={(text) => {
            setPassword(text);
            setError("");
          }}
        />

        {/* CONFIRM PASSWORD */}

        <TextInput
          placeholder="Confirm Password"
          placeholderTextColor="#94A3B8"
          secureTextEntry
          style={styles.input}
          value={confirmPassword}
          onChangeText={(text) => {
            setConfirmPassword(text);
            setError("");
          }}
        />

        {/* REGISTER BUTTON */}

        <TouchableOpacity
          style={styles.button}
          onPress={handleRegister}
        >

          <Text style={styles.buttonText}>
            REGISTER
          </Text>

        </TouchableOpacity>

        {/* LOGIN LINK */}

        <TouchableOpacity
          onPress={() =>
            navigation.navigate("Login")
          }
        >

          <Text style={styles.loginText}>
            Already have an account? Login
          </Text>

        </TouchableOpacity>

      </View>

    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#020617",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  card: {
    width: "100%",
    maxWidth: 400,
    backgroundColor: "#0F172A",
    borderRadius: 25,
    padding: 30,
    borderWidth: 1,
    borderColor: "#1E293B",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 10,
  },

  logo: {
    fontSize: 55,
    textAlign: "center",
    marginBottom: 10,
  },

  title: {
    color: "white",
    fontSize: 30,
    fontWeight: "700",
    textAlign: "center",
  },

  subtitle: {
    color: "#94A3B8",
    textAlign: "center",
    marginTop: 10,
    marginBottom: 25,
    fontSize: 16,
  },

  errorBox: {
    backgroundColor: "#7F1D1D",
    padding: 12,
    borderRadius: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#EF4444",
  },

  errorText: {
    color: "#FCA5A5",
    textAlign: "center",
    fontSize: 14,
    fontWeight: "600",
  },

  input: {
    backgroundColor: "#1E293B",
    color: "white",
    padding: 16,
    borderRadius: 14,
    marginBottom: 18,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#334155",
  },

  button: {
    backgroundColor: "#2563EB",
    padding: 17,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 10,
  },

  buttonText: {
    color: "white",
    fontSize: 17,
    fontWeight: "700",
  },

  loginText: {
    color: "#94A3B8",
    textAlign: "center",
    marginTop: 20,
    fontSize: 14,
  },

});