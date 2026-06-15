import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import React from "react";
import {
  Alert,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useWallet } from "@/context/WalletContext";

const SETTINGS_ITEMS = [
  { label: "Connected Account", icon: "link" as const },
  { label: "Privacy and security", icon: "shield" as const },
  { label: "Login Settings", icon: "lock" as const },
  { label: "Service Center", icon: "phone" as const },
];

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const { userName, logout } = useWallet();

  const handleDeleteAccount = () => {
    Alert.alert("Delete Account", "Are you sure? This action cannot be undone.", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
          await logout();
          router.replace("/login");
        },
      },
    ]);
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top + 20 }]}>
      <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
        <Feather name="arrow-left-circle" size={32} color="#45197D" />
      </TouchableOpacity>

      <View style={styles.profileSection}>
        <View style={styles.avatarWrapper}>
          <View style={styles.avatar}>
            <Feather name="user" size={42} color="#5B259F" />
          </View>
          <TouchableOpacity style={styles.changeTag}>
            <Text style={styles.changeText}>change</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.nameRow}>
          <Text style={styles.userName}>{userName}</Text>
          <TouchableOpacity style={styles.editIcon}>
            <Feather name="edit-2" size={16} color="#60708F" />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.menuList}>
        {SETTINGS_ITEMS.map((item) => (
          <TouchableOpacity key={item.label} style={styles.menuItem} activeOpacity={0.7}>
            <Text style={styles.menuLabel}>{item.label}</Text>
            <Feather name="chevron-right" size={18} color="#363853" />
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.deleteSection} onPress={handleDeleteAccount} activeOpacity={0.7}>
        <View style={styles.deleteIcon}>
          <Feather name="trash-2" size={30} color="#5B259F" />
        </View>
        <Text style={styles.deleteText}>Delete Account</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 33,
  },
  backBtn: {
    marginBottom: 24,
    alignSelf: "flex-start",
  },
  profileSection: {
    alignItems: "center",
    marginBottom: 32,
  },
  avatarWrapper: {
    position: "relative",
    marginBottom: 12,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#F2F2F2",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 0.5,
    borderColor: "#E0E0E0",
  },
  changeTag: {
    position: "absolute",
    bottom: 0,
    left: "50%",
    transform: [{ translateX: -8 }],
    backgroundColor: "#5B259F",
    borderRadius: 8,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  changeText: {
    fontFamily: "Quicksand_500Medium",
    fontSize: 10,
    color: "#FFFFFF",
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  userName: {
    fontFamily: "Rubik_500Medium",
    fontSize: 24,
    color: "#130138",
  },
  editIcon: {
    padding: 4,
  },
  menuList: {
    gap: 28,
    marginBottom: 48,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  menuLabel: {
    fontFamily: "Quicksand_500Medium",
    fontSize: 16,
    color: "#130138",
  },
  deleteSection: {
    alignItems: "center",
    gap: 8,
  },
  deleteIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 0.5,
    borderColor: "#E0E0E0",
    alignItems: "center",
    justifyContent: "center",
  },
  deleteText: {
    fontFamily: "Rubik_500Medium",
    fontSize: 18,
    color: "#5B259F",
  },
});
