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

export default function LoginScreen({
  navigation,
}) {

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [error, setError] =
    useState("");

  // LOGIN FUNCTION

  const handleLogin = async () => {

    setError("");

    if (!email && !password) {

      setError(
        "Please enter email and password"
      );

      return;
    }

    if (!email) {

      setError(
        "Please enter your email"
      );

      return;
    }

    if (!password) {

      setError(
        "Please enter your password"
      );

      return;
    }

    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {

      setError(
        "Please enter valid email"
      );

      return;
    }

    try {

      // LOGIN API

      const res =
        await axios.post(
          "http://localhost:5000/api/auth/login",
          {
            email,
            password,
          }
        );

      // SUCCESS LOGIN

      navigation.navigate(
        "Chat",
        {
          userEmail:
            res.data.user.email,
        }
      );

    } catch (error) {

      setError(
        error.response?.data?.message ||
        "Login Failed"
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
          AI Chat App
        </Text>

        <Text style={styles.subtitle}>
          Welcome Back 👋
        </Text>

        {/* ERROR */}

        {error ? (

          <View style={styles.errorBox}>

            <Text style={styles.errorText}>
              {error}
            </Text>

          </View>

        ) : null}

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

        {/* LOGIN BUTTON */}

        <TouchableOpacity
          style={styles.button}
          onPress={handleLogin}
        >

          <Text style={styles.buttonText}>
            LOGIN
          </Text>

        </TouchableOpacity>

        {/* REGISTER */}

        <TouchableOpacity
          onPress={() =>
            navigation.navigate("Register")
          }
        >

          <Text style={styles.registerText}>
            Don't have an account?
            Register
          </Text>

        </TouchableOpacity>

        {/* FOOTER */}

        <Text style={styles.footer}>
          Powered by React Native
        </Text>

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
    color: "#fff",
    fontSize: 32,
    fontWeight: "bold",
    textAlign: "center",
  },

  subtitle: {
    color: "#94A3B8",
    fontSize: 16,
    textAlign: "center",
    marginTop: 10,
    marginBottom: 25,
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
    color: "#fff",
    padding: 16,
    borderRadius: 14,
    marginBottom: 20,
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
    color: "#fff",
    fontSize: 17,
    fontWeight: "bold",
    letterSpacing: 1,
  },

  registerText: {
    color: "#94A3B8",
    textAlign: "center",
    marginTop: 20,
    fontSize: 14,
  },

  footer: {
    color: "#64748B",
    textAlign: "center",
    marginTop: 25,
    fontSize: 13,
  },

});