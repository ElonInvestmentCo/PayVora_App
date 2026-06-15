import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useWallet } from "@/context/WalletContext";
import type { Notification } from "@/context/WalletContext";

function NotificationCard({ item }: { item: Notification }) {
  const isIncome = item.type === "income";
  return (
    <View style={styles.card}>
      <View style={styles.cardContent}>
        <Text style={styles.cardDate}>{item.date}</Text>
        <Text style={styles.cardTitle}>{item.title}</Text>
        <Text style={styles.cardCategory}>'{item.category}'</Text>
      </View>
      <View style={[styles.arrowContainer, { borderColor: isIncome ? "#56BE15" : "#FF3333" }]}>
        <Feather
          name={isIncome ? "arrow-up" : "arrow-down"}
          size={14}
          color={isIncome ? "#56BE15" : "#FF3333"}
        />
      </View>
    </View>
  );
}

export default function NotificationsScreen() {
  const insets = useSafeAreaInsets();
  const { notifications } = useWallet();
  const topPadding = Platform.OS === "web" ? 67 : insets.top;

  const newNotifs = notifications.filter((n) => n.isNew);
  const recentNotifs = notifications.filter((n) => !n.isNew);

  return (
    <View style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
      <View style={[styles.pageHeader, { paddingTop: topPadding + 12 }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Feather name="arrow-left-circle" size={32} color="#45197D" />
        </TouchableOpacity>
        <Text style={styles.pageTitle}>Notification</Text>
        <View style={{ width: 32 }} />
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.container,
          { paddingBottom: Platform.OS === "web" ? 140 : 120 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {newNotifs.length > 0 && (
          <>
            <View style={styles.sectionRow}>
              <Text style={styles.sectionTitle}>New</Text>
              <View style={styles.redDot} />
            </View>
            {newNotifs.map((n) => (
              <NotificationCard key={n.id} item={n} />
            ))}
          </>
        )}

        {recentNotifs.length > 0 && (
          <>
            <Text style={[styles.sectionTitle, { marginTop: 20 }]}>Recent</Text>
            {recentNotifs.map((n) => (
              <NotificationCard key={n.id} item={n} />
            ))}
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  pageHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 24,
    paddingBottom: 12,
  },
  backBtn: {
    padding: 4,
  },
  pageTitle: {
    fontFamily: "Rubik_500Medium",
    fontSize: 22,
    color: "#130138",
  },
  container: {
    paddingHorizontal: 24,
  },
  sectionRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 12,
  },
  sectionTitle: {
    fontFamily: "Quicksand_500Medium",
    fontSize: 16,
    color: "#363853",
    marginBottom: 12,
  },
  redDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#FF3333",
    marginBottom: 12,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 3, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  cardContent: {
    flex: 1,
  },
  cardDate: {
    fontFamily: "Quicksand_500Medium",
    fontSize: 10,
    color: "#BDBDBD",
    marginBottom: 4,
  },
  cardTitle: {
    fontFamily: "Quicksand_500Medium",
    fontSize: 13,
    color: "#363853",
    lineHeight: 18,
    marginBottom: 4,
  },
  cardCategory: {
    fontFamily: "Quicksand_500Medium",
    fontSize: 10,
    color: "#BDBDBD",
  },
  arrowContainer: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 12,
  },
});
