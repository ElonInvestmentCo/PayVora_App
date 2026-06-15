import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import { router, useLocalSearchParams } from "expo-router";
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

export default function CardDetailScreen() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { cards, deleteCard } = useWallet();

  const card = cards.find((c) => c.id === id) ?? cards[0];

  const handleDelete = () => {
    Alert.alert("Delete Card", "Are you sure you want to delete this card?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
          if (card) deleteCard(card.id);
          router.back();
        },
      },
    ]);
  };

  if (!card) return null;

  const DETAILS = [
    { label: "Name", value: card.name },
    { label: "Bank", value: card.bank },
    { label: "Account", value: card.account },
    { label: "Status", value: card.status },
    { label: "Valid", value: card.valid },
  ];

  return (
    <View style={[styles.container, { paddingTop: insets.top + 20 }]}>
      <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
        <Feather name="arrow-left-circle" size={32} color="#45197D" />
      </TouchableOpacity>

      <Text style={styles.title}>Detail card</Text>

      <View style={styles.cardWrapper}>
        <LinearGradient
          colors={["#5B259F", "#45197D"]}
          style={styles.card}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
        >
          <View style={styles.ellipse1} />
          <View style={styles.ellipse2} />
          <View style={styles.ellipse3} />
          <View style={styles.cardInner}>
            <View style={styles.chip}>
              <View style={styles.chipLine} />
            </View>
            <Text style={styles.visaText}>VISA</Text>
          </View>
        </LinearGradient>
        <View style={styles.cardShadow} />
      </View>

      <View style={styles.detailsContainer}>
        {DETAILS.map((detail) => (
          <View key={detail.label} style={styles.detailRow}>
            <Text style={styles.detailLabel}>{detail.label}</Text>
            <Text style={styles.detailValue}>{detail.value}</Text>
          </View>
        ))}
      </View>

      <TouchableOpacity onPress={handleDelete} style={styles.deleteBtn} activeOpacity={0.7}>
        <Text style={styles.deleteText}>Delete Card</Text>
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
    marginBottom: 20,
  },
  title: {
    fontFamily: "Rubik_500Medium",
    fontSize: 24,
    color: "#130138",
    marginBottom: 24,
  },
  cardWrapper: {
    position: "relative",
    marginBottom: 16,
  },
  card: {
    width: 311,
    height: 190,
    borderRadius: 45,
    overflow: "hidden",
    padding: 24,
    justifyContent: "flex-end",
  },
  ellipse1: {
    position: "absolute",
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 3.5,
    borderColor: "#D71CDB",
    left: -20,
    bottom: -30,
  },
  ellipse2: {
    position: "absolute",
    width: 45,
    height: 45,
    borderRadius: 22,
    backgroundColor: "#6E34B8",
    right: 20,
    top: -12,
  },
  ellipse3: {
    position: "absolute",
    width: 55,
    height: 55,
    borderRadius: 27,
    borderWidth: 3.5,
    borderColor: "#9038FF",
    right: -8,
    top: 30,
  },
  cardInner: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },
  chip: {
    width: 35,
    height: 26,
    backgroundColor: "#FFD686",
    borderRadius: 6,
    justifyContent: "center",
    alignItems: "center",
  },
  chipLine: {
    width: 1.5,
    height: 26,
    backgroundColor: "rgba(69,25,125,0.5)",
  },
  visaText: {
    fontFamily: "Quicksand_700Bold",
    fontSize: 18,
    color: "#FFFFFF",
    letterSpacing: 2,
    fontStyle: "italic",
  },
  cardShadow: {
    position: "absolute",
    bottom: -8,
    alignSelf: "center",
    width: 200,
    height: 16,
    backgroundColor: "rgba(91,37,159,0.6)",
    borderRadius: 100,
    opacity: 0.5,
  },
  detailsContainer: {
    width: "100%",
    gap: 20,
    marginTop: 8,
    marginBottom: 32,
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  detailLabel: {
    fontFamily: "Quicksand_500Medium",
    fontSize: 16,
    color: "#BDBDBD",
  },
  detailValue: {
    fontFamily: "Quicksand_500Medium",
    fontSize: 16,
    color: "#000000",
  },
  deleteBtn: {
    paddingVertical: 8,
  },
  deleteText: {
    fontFamily: "Rubik_500Medium",
    fontSize: 18,
    color: "#5B259F",
  },
});
