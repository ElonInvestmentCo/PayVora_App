import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function TransferScreen() {
  const insets = useSafeAreaInsets();
  const [amount, setAmount] = useState("1200");

  const handleKey = async (key: string) => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (key === "DEL") {
      setAmount((prev) => prev.slice(0, -1) || "0");
    } else {
      setAmount((prev) => {
        const next = prev === "0" ? key : prev + key;
        return next;
      });
    }
  };

  const handleTransfer = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    router.back();
  };

  const numPad = [
    ["1", "2", "3"],
    ["4", "5", "6"],
    ["7", "8", "9"],
    ["00", "0", "DEL"],
  ];

  return (
    <View style={[styles.container, { paddingTop: insets.top + 20, paddingBottom: insets.bottom + 20 }]}>
      <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
        <Feather name="arrow-left-circle" size={32} color="#45197D" />
      </TouchableOpacity>

      <Text style={styles.amount}>${amount}</Text>

      <View style={styles.bankSelector}>
        <View style={styles.bankIconPlaceholder}>
          <Feather name="credit-card" size={20} color="#363853" />
        </View>
        <Text style={styles.bankName}>Mabank</Text>
        <Feather name="chevron-down" size={18} color="#363853" />
      </View>

      <View style={styles.numPad}>
        {numPad.map((row, ri) => (
          <View key={ri} style={styles.numRow}>
            {row.map((key) => (
              <TouchableOpacity
                key={key}
                style={styles.numKey}
                onPress={() => handleKey(key)}
                activeOpacity={0.7}
              >
                {key === "DEL" ? (
                  <Feather name="delete" size={22} color="#363853" />
                ) : (
                  <Text style={styles.numText}>{key}</Text>
                )}
              </TouchableOpacity>
            ))}
          </View>
        ))}
      </View>

      <TouchableOpacity style={styles.transferBtn} onPress={handleTransfer} activeOpacity={0.85}>
        <Text style={styles.transferText}>Transfer</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 33,
    alignItems: "center",
  },
  backBtn: {
    alignSelf: "flex-start",
    marginBottom: 16,
  },
  amount: {
    fontFamily: "Rubik_500Medium",
    fontSize: 36,
    color: "#2F1155",
    marginBottom: 24,
    letterSpacing: 0.5,
  },
  bankSelector: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F2F2F2",
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 18,
    width: "100%",
    gap: 12,
    marginBottom: 28,
  },
  bankIconPlaceholder: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  bankName: {
    flex: 1,
    fontFamily: "Quicksand_500Medium",
    fontSize: 16,
    color: "#363853",
  },
  numPad: {
    width: "100%",
    gap: 16,
    marginBottom: 28,
  },
  numRow: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  numKey: {
    width: 70,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  numText: {
    fontFamily: "Quicksand_500Medium",
    fontSize: 24,
    color: "#363853",
  },
  transferBtn: {
    backgroundColor: "#5B259F",
    borderRadius: 15,
    paddingVertical: 20,
    paddingHorizontal: 60,
    width: 201,
    alignItems: "center",
  },
  transferText: {
    fontFamily: "Quicksand_500Medium",
    fontSize: 20,
    color: "#FFFFFF",
  },
});
