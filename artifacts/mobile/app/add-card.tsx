import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useWallet } from "@/context/WalletContext";

export default function AddCardScreen() {
  const insets = useSafeAreaInsets();
  const { addCard } = useWallet();

  const handleAdd = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    addCard();
    router.back();
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top + 20 }]}>
      <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
        <Feather name="arrow-left-circle" size={32} color="#45197D" />
      </TouchableOpacity>

      <Text style={styles.title}>Add card</Text>

      <View style={styles.cardWrapper}>
        <LinearGradient
          colors={["#6E34B8", "#45197D"]}
          style={styles.card}
          start={{ x: 0.2, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.ellipse1} />
          <View style={styles.ellipse2} />
          <View style={styles.ellipse3} />

          <View style={styles.cardContent}>
            <View style={styles.chip}>
              <View style={styles.chipLine} />
            </View>
            <Text style={styles.visaText}>VISA</Text>
          </View>
        </LinearGradient>
        <View style={styles.cardShadow} />
      </View>

      <Text style={styles.description}>
        Add a new card on your wallet for easy life
      </Text>

      <TouchableOpacity style={styles.addBtn} onPress={handleAdd} activeOpacity={0.85}>
        <Text style={styles.addBtnText}>Add Card</Text>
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
    marginBottom: 24,
  },
  title: {
    fontFamily: "Rubik_500Medium",
    fontSize: 24,
    color: "#130138",
    marginBottom: 40,
  },
  cardWrapper: {
    position: "relative",
    marginBottom: 20,
  },
  card: {
    width: 240,
    height: 340,
    borderRadius: 50,
    overflow: "hidden",
    position: "relative",
    padding: 24,
    justifyContent: "flex-end",
  },
  ellipse1: {
    position: "absolute",
    width: 180,
    height: 180,
    borderRadius: 90,
    borderWidth: 4,
    borderColor: "#D71CDB",
    right: -40,
    bottom: -40,
  },
  ellipse2: {
    position: "absolute",
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#6E34B8",
    left: -15,
    top: -15,
  },
  ellipse3: {
    position: "absolute",
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 4,
    borderColor: "#9038FF",
    right: -8,
    top: -10,
  },
  cardContent: {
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
    fontSize: 20,
    color: "#FFFFFF",
    letterSpacing: 2,
    fontStyle: "italic",
  },
  cardShadow: {
    position: "absolute",
    bottom: -10,
    alignSelf: "center",
    width: 180,
    height: 18,
    backgroundColor: "rgba(91,37,159,0.6)",
    borderRadius: 100,
    opacity: 0.5,
  },
  description: {
    fontFamily: "Quicksand_500Medium",
    fontSize: 15,
    textAlign: "center",
    color: "#000000",
    lineHeight: 22,
    marginBottom: 32,
    paddingHorizontal: 20,
  },
  addBtn: {
    backgroundColor: "#5B259F",
    borderRadius: 15,
    paddingVertical: 18,
    paddingHorizontal: 50,
  },
  addBtnText: {
    fontFamily: "Quicksand_700Bold",
    fontSize: 17,
    color: "#FFFFFF",
  },
});
