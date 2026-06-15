import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import React from "react";
import {
  Alert,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useWallet } from "@/context/WalletContext";

const MENU_ITEMS = [
  { label: "Profile", icon: "user" as const, route: "/profile" },
  { label: "Notifications", icon: "bell" as const, route: null },
  { label: "Your Wallet", icon: "credit-card" as const, route: null },
  { label: "Login Settings", icon: "key" as const, route: null },
  { label: "Service Center", icon: "phone" as const, route: null },
];

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const { logout } = useWallet();
  const topPadding = Platform.OS === "web" ? 67 : insets.top;

  const handleLogout = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    await logout();
    router.replace("/login");
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: "#FFFFFF" }}
      contentContainerStyle={[
        styles.container,
        { paddingTop: topPadding + 10, paddingBottom: Platform.OS === "web" ? 140 : 120 },
      ]}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.backRow}>
        <TouchableOpacity onPress={() => router.back()}>
          <Feather name="arrow-left-circle" size={32} color="#45197D" />
        </TouchableOpacity>
        <Text style={styles.title}>Settings</Text>
        <View style={{ width: 32 }} />
      </View>

      <View style={styles.menuList}>
        {MENU_ITEMS.map((item) => (
          <TouchableOpacity
            key={item.label}
            style={styles.menuItem}
            onPress={() => {
              if (item.route) router.push(item.route as any);
            }}
            activeOpacity={0.7}
          >
            <View style={styles.menuLeft}>
              <View style={styles.iconBox}>
                <Feather name={item.icon} size={22} color="#130138" />
              </View>
              <Text style={styles.menuLabel}>{item.label}</Text>
            </View>
            <Feather name="chevron-right" size={18} color="#363853" />
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.logoutSection} onPress={handleLogout} activeOpacity={0.7}>
        <View style={styles.logoutIcon}>
          <Feather name="log-out" size={30} color="#5B259F" />
        </View>
        <Text style={styles.logoutText}>Log Out</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 33,
  },
  backRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 32,
  },
  title: {
    fontFamily: "Rubik_500Medium",
    fontSize: 22,
    color: "#130138",
  },
  menuList: {
    gap: 24,
    marginBottom: 40,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  menuLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "rgba(39,34,70,0.1)",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 12,
    elevation: 4,
  },
  menuLabel: {
    fontFamily: "Quicksand_500Medium",
    fontSize: 16,
    color: "#130138",
  },
  logoutSection: {
    alignItems: "center",
    gap: 8,
    paddingTop: 20,
  },
  logoutIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 0.5,
    borderColor: "#E0E0E0",
    alignItems: "center",
    justifyContent: "center",
  },
  logoutText: {
    fontFamily: "Rubik_500Medium",
    fontSize: 18,
    color: "#5B259F",
  },
});
