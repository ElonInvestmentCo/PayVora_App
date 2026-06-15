import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useWallet } from "@/context/WalletContext";

export default function LoginScreen() {
  const insets = useSafeAreaInsets();
  const { login } = useWallet();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    await login(username || "Jaka");
    router.replace("/(tabs)/");
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: "#FFFFFF" }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={[
          styles.container,
          { paddingTop: insets.top + 40, paddingBottom: insets.bottom + 20 },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.heading}>Welcome back{"\n"}to Mabank Wallet</Text>

        <Text style={styles.socialLabel}>Sign up with</Text>
        <View style={styles.socialRow}>
          <TouchableOpacity style={styles.googleBtn}>
            <View style={styles.googleIcon}>
              <View style={[styles.googleSegment, { backgroundColor: "#4285F4", top: 0, right: 0, width: "50%", height: "60%" }]} />
              <View style={[styles.googleSegment, { backgroundColor: "#34A853", bottom: 0, left: 0, width: "55%", height: "45%" }]} />
              <View style={[styles.googleSegment, { backgroundColor: "#FBBC05", top: 0, left: 0, width: "35%", height: "70%" }]} />
              <View style={[styles.googleSegment, { backgroundColor: "#EB4335", top: 0, right: "20%", width: "40%", height: "45%" }]} />
            </View>
            <Text style={styles.googleText}>Google</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.facebookBtn}>
            <View style={styles.fbIconContainer}>
              <Text style={styles.fbLetter}>f</Text>
            </View>
            <Text style={styles.facebookText}>Facebook</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.inputContainer}>
          <Feather name="user" size={20} color="#828282" />
          <TextInput
            style={styles.input}
            placeholder="Username"
            placeholderTextColor="#BDBDBD"
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
          />
        </View>

        <View style={styles.inputContainer}>
          <Feather name="key" size={20} color="#828282" />
          <TextInput
            style={styles.input}
            placeholder="Password"
            placeholderTextColor="#BDBDBD"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
          />
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <Feather name={showPassword ? "eye" : "eye-off"} size={18} color="#828282" />
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.loginBtn} onPress={handleLogin} activeOpacity={0.85}>
          <Text style={styles.loginText}>Login</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/signup")} style={styles.signupLink}>
          <Text style={styles.signupText}>
            Don't have an account yet?{" "}
            <Text style={styles.signupHighlight}>Register</Text>
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    paddingHorizontal: 33,
    alignItems: "center",
  },
  heading: {
    fontFamily: "Rubik_500Medium",
    fontSize: 24,
    lineHeight: 32,
    textAlign: "center",
    color: "#2F1155",
    marginBottom: 32,
  },
  socialLabel: {
    fontFamily: "Quicksand_500Medium",
    fontSize: 13,
    color: "#BDBDBD",
    marginBottom: 12,
  },
  socialRow: {
    flexDirection: "row",
    gap: 16,
    marginBottom: 32,
    width: "100%",
  },
  googleBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    height: 60,
    gap: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  googleIcon: {
    width: 24,
    height: 24,
    position: "relative",
    overflow: "hidden",
  },
  googleSegment: {
    position: "absolute",
  },
  googleText: {
    fontFamily: "Quicksand_500Medium",
    fontSize: 15,
    color: "#BDBDBD",
  },
  facebookBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#4368C7",
    borderRadius: 15,
    height: 60,
    gap: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  fbIconContainer: {
    width: 24,
    height: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  fbLetter: {
    color: "#FFFFFF",
    fontSize: 18,
    fontFamily: "Rubik_700Bold",
  },
  facebookText: {
    fontFamily: "Quicksand_500Medium",
    fontSize: 15,
    color: "#FFFFFF",
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F2F2F2",
    borderRadius: 15,
    paddingHorizontal: 20,
    height: 54,
    width: "100%",
    marginBottom: 16,
    gap: 14,
  },
  input: {
    flex: 1,
    fontFamily: "Quicksand_500Medium",
    fontSize: 16,
    color: "#363853",
  },
  loginBtn: {
    backgroundColor: "#5B259F",
    borderRadius: 15,
    height: 63,
    width: 193,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
    marginBottom: 20,
  },
  loginText: {
    fontFamily: "Quicksand_700Bold",
    fontSize: 18,
    color: "#FFFFFF",
  },
  signupLink: {
    paddingVertical: 8,
  },
  signupText: {
    fontFamily: "Quicksand_500Medium",
    fontSize: 13,
    color: "#BDBDBD",
  },
  signupHighlight: {
    color: "#5B259F",
    fontFamily: "Quicksand_700Bold",
  },
});
