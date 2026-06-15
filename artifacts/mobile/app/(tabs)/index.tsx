import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import React from "react";
import {
  Image,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { WalletCard } from "@/components/WalletCard";
import { TransactionItem } from "@/components/TransactionItem";
import { useWallet } from "@/context/WalletContext";

const QUICK_ACTIONS = [
  { label: "Transfer", icon: "repeat" as const, route: "/transfer" },
  { label: "Payment", icon: "upload" as const, route: null },
  { label: "Payout", icon: "send" as const, route: null },
  { label: "Top up", icon: "plus-circle" as const, route: "/add-card" },
];

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { userName, cards, transactions } = useWallet();
  const card = cards[0];

  const topPadding = Platform.OS === "web" ? 67 : insets.top;

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: "#FFFFFF" }}
      contentContainerStyle={[
        styles.container,
        { paddingTop: topPadding + 10, paddingBottom: Platform.OS === "web" ? 140 : 120 },
      ]}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <View>
          <Text style={styles.walletTitle}>Wallet</Text>
          <View style={styles.activeRow}>
            <View style={styles.activeDot} />
            <Text style={styles.activeText}>Active</Text>
          </View>
        </View>
        <View style={styles.avatar}>
          <Feather name="user" size={20} color="#5B259F" />
        </View>
      </View>

      <WalletCard
        balance={card?.balance ?? 1234}
        cardName={card?.bank ?? "Mabank"}
      />

      <View style={styles.actionsRow}>
        {QUICK_ACTIONS.map((action) => (
          <TouchableOpacity
            key={action.label}
            style={styles.actionItem}
            onPress={async () => {
              await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              if (action.route) router.push(action.route as any);
            }}
            activeOpacity={0.75}
          >
            <View style={styles.actionBtn}>
              <Feather name={action.icon} size={26} color="#2F1155" />
            </View>
            <Text style={styles.actionLabel}>{action.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Last Transaction</Text>
        <TouchableOpacity>
          <Text style={styles.viewAll}>View All</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.transactionList}>
        {transactions.slice(0, 3).map((t) => (
          <TransactionItem key={t.id} transaction={t} />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 33,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  walletTitle: {
    fontFamily: "Rubik_500Medium",
    fontSize: 24,
    lineHeight: 28,
    letterSpacing: 0.12,
    color: "#130138",
  },
  activeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 2,
  },
  activeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#56BE15",
  },
  activeText: {
    fontFamily: "Quicksand_500Medium",
    fontSize: 16,
    lineHeight: 20,
    letterSpacing: 0.08,
    color: "#BDBDBD",
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#F2F2F2",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#E5E5E5",
  },
  actionsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 24,
    marginBottom: 8,
  },
  actionItem: {
    alignItems: "center",
    gap: 10,
  },
  actionBtn: {
    width: 48,
    height: 48,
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
  actionLabel: {
    fontFamily: "Quicksand_500Medium",
    fontSize: 13,
    lineHeight: 16,
    letterSpacing: 0.065,
    color: "#8438FF",
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 28,
    marginBottom: 4,
  },
  sectionTitle: {
    fontFamily: "Rubik_500Medium",
    fontSize: 18,
    lineHeight: 21,
    letterSpacing: 0.09,
    color: "#130138",
  },
  viewAll: {
    fontFamily: "Quicksand_500Medium",
    fontSize: 13,
    lineHeight: 16,
    letterSpacing: 0.065,
    textAlign: "right",
    color: "#8438FF",
  },
  transactionList: {
    gap: 4,
  },
});
