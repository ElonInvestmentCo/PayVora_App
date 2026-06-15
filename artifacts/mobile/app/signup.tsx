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

import { FacebookIcon } from "@/components/FacebookIcon";
import { GoogleIcon } from "@/components/GoogleIcon";
import { KeySquareIcon } from "@/components/KeySquareIcon";
import { ProfileIcon } from "@/components/ProfileIcon";
import { SmsIcon } from "@/components/SmsIcon";
import { useWallet } from "@/context/WalletContext";

export default function SignUpScreen() {
  const insets = useSafeAreaInsets();
  const { login } = useWallet();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleRegister = async () => {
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
        <Text style={styles.heading}>
          Immediately feel the ease of transacting just by registering
        </Text>

        <Text style={styles.socialLabel}>Sign up with</Text>
        <View style={styles.socialRow}>
          <TouchableOpacity style={styles.googleBtn}>
            <GoogleIcon size={24} />
            <Text style={styles.googleText}>Google</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.facebookBtn}>
            <FacebookIcon size={24} />
            <Text style={styles.facebookText}>Facebook</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.inputContainer}>
          <ProfileIcon size={24} color="#828282" strokeWidth={1.5} />
          <TextInput
            style={styles.input}
            placeholder="Username"
            placeholderTextColor="#828282"
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
          />
        </View>

        <View style={styles.inputContainer}>
          <SmsIcon size={24} color="#828282" />
          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor="#828282"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        <View style={styles.inputContainer}>
          <KeySquareIcon size={24} color="#828282" />
          <TextInput
            style={styles.input}
            placeholder="Password"
            placeholderTextColor="#828282"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
          />
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <Feather name={showPassword ? "eye" : "eye-off"} size={18} color="#828282" />
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.registerBtn} onPress={handleRegister} activeOpacity={0.85}>
          <Text style={styles.registerText}>Register</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/login")} style={styles.loginLink}>
          <Text style={styles.loginText}>
            You have account?{" "}
            <Text style={styles.loginHighlight}>Login</Text>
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
    lineHeight: 28,
    textAlign: "center",
    letterSpacing: 0.12,
    color: "#2F1155",
    marginBottom: 32,
  },
  socialLabel: {
    fontFamily: "Quicksand_500Medium",
    fontSize: 13,
    lineHeight: 16,
    textAlign: "center",
    letterSpacing: 0.065,
    color: "#BDBDBD",
    marginBottom: 12,
  },
  socialRow: {
    flexDirection: "row",
    gap: 16,
    marginBottom: 28,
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
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 3,
  },
  googleText: {
    fontFamily: "Quicksand_500Medium",
    fontSize: 16,
    lineHeight: 20,
    letterSpacing: 0.08,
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
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 3,
  },
  _unused_fbLetter: {
    color: "#FFFFFF",
    fontSize: 18,
    fontFamily: "Rubik_700Bold",
  },
  facebookText: {
    fontFamily: "Quicksand_500Medium",
    fontSize: 16,
    lineHeight: 20,
    letterSpacing: 0.08,
    color: "#FFFFFF",
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F2F2F2",
    borderRadius: 15,
    paddingLeft: 20,
    paddingRight: 16,
    height: 54,
    width: "100%",
    marginBottom: 16,
    gap: 20,
  },
  input: {
    flex: 1,
    fontFamily: "Quicksand_500Medium",
    fontSize: 16,
    lineHeight: 20,
    letterSpacing: 0.08,
    color: "#363853",
  },
  registerBtn: {
    backgroundColor: "#5B259F",
    borderRadius: 15,
    width: 193,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 20,
    paddingHorizontal: 60,
    marginTop: 8,
    marginBottom: 20,
  },
  registerText: {
    fontFamily: "Quicksand_700Bold",
    fontSize: 18,
    lineHeight: 22,
    textAlign: "center",
    color: "#FFFFFF",
  },
  loginLink: {
    paddingVertical: 8,
  },
  loginText: {
    fontFamily: "Quicksand_500Medium",
    fontSize: 13,
    lineHeight: 16,
    letterSpacing: 0.065,
    color: "#BDBDBD",
  },
  loginHighlight: {
    color: "#5B259F",
    fontFamily: "Quicksand_700Bold",
    fontSize: 13,
    lineHeight: 16,
    letterSpacing: 0.065,
  },
});
