import React from "react";
import { StyleSheet, Text, View } from "react-native";
import type { Transaction } from "@/context/WalletContext";

const LOGO_COLORS: Record<string, { bg: string; text: string }> = {
  N: { bg: "#E50914", text: "#FFFFFF" },
  P: { bg: "#4368C7", text: "#FFFFFF" },
  PL: { bg: "#24BEEF", text: "#FFFFFF" },
  T: { bg: "#56BE15", text: "#FFFFFF" },
};

interface TransactionItemProps {
  transaction: Transaction;
}

export function TransactionItem({ transaction }: TransactionItemProps) {
  const logoStyle = LOGO_COLORS[transaction.logo] ?? { bg: "#8438FF", text: "#FFF" };
  const isPositive = transaction.amount > 0;

  return (
    <View style={styles.container}>
      <View style={[styles.logoContainer, { backgroundColor: logoStyle.bg }]}>
        <Text style={[styles.logoText, { color: logoStyle.text }]}>{transaction.logo}</Text>
      </View>
      <View style={styles.info}>
        <Text style={styles.name}>{transaction.name}</Text>
        <Text style={styles.category}>{transaction.category}</Text>
      </View>
      <Text style={[styles.amount, isPositive ? styles.income : styles.expense]}>
        {isPositive ? "+" : ""}${Math.abs(transaction.amount)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    gap: 12,
  },
  logoContainer: {
    width: 39,
    height: 39,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  logoText: {
    fontSize: 12,
    fontFamily: "Quicksand_700Bold",
  },
  info: {
    flex: 1,
  },
  name: {
    fontFamily: "Rubik_400Regular",
    fontSize: 16,
    lineHeight: 19,
    color: "#000000",
  },
  category: {
    fontFamily: "Quicksand_500Medium",
    fontSize: 13,
    lineHeight: 16,
    letterSpacing: 0.065,
    color: "#BDBDBD",
  },
  amount: {
    fontFamily: "Rubik_400Regular",
    fontSize: 16,
    lineHeight: 19,
    textAlign: "right",
  },
  income: {
    color: "#56BE15",
  },
  expense: {
    color: "#363853",
  },
});
