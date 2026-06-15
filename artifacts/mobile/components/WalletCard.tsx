import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

interface WalletCardProps {
  balance: number;
  cardName: string;
}

export function WalletCard({ balance, cardName }: WalletCardProps) {
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={["#45197D", "#5B259F"]}
        style={styles.card}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.ellipse1} />
        <View style={styles.ellipse2} />
        <View style={styles.ellipse3} />

        <View style={styles.content}>
          <View style={styles.topRow}>
            <View>
              <Text style={styles.label}>Balance</Text>
              <Text style={styles.balance}>${balance.toLocaleString()}</Text>
            </View>
            <View style={styles.divider} />
            <View>
              <Text style={styles.label}>Card</Text>
              <Text style={styles.cardName}>{cardName}</Text>
            </View>
          </View>

          <View style={styles.chipRow}>
            <View style={styles.chip}>
              <View style={styles.chipLine} />
            </View>
            <Text style={styles.visaText}>VISA</Text>
          </View>
        </View>
      </LinearGradient>
      <View style={styles.shadow} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginVertical: 8,
  },
  card: {
    width: 310,
    height: 140,
    borderRadius: 50,
    overflow: "hidden",
    position: "relative",
  },
  ellipse1: {
    position: "absolute",
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: "#9038FF",
    right: -30,
    bottom: -30,
  },
  ellipse2: {
    position: "absolute",
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#6E34B8",
    left: 10,
    top: -15,
  },
  ellipse3: {
    position: "absolute",
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 3,
    borderColor: "#D71CDB",
    right: 30,
    bottom: -20,
    opacity: 0.7,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingVertical: 20,
    justifyContent: "space-between",
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  label: {
    fontFamily: "Quicksand_500Medium",
    fontSize: 11,
    color: "rgba(255,255,255,0.7)",
    letterSpacing: 0.5,
  },
  balance: {
    fontFamily: "Quicksand_700Bold",
    fontSize: 20,
    color: "#FFFFFF",
    marginTop: 2,
  },
  divider: {
    width: 1,
    height: 36,
    backgroundColor: "rgba(255,255,255,0.3)",
  },
  cardName: {
    fontFamily: "Quicksand_700Bold",
    fontSize: 18,
    color: "#FFFFFF",
    marginTop: 2,
  },
  chipRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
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
  shadow: {
    position: "absolute",
    bottom: -8,
    width: 220,
    height: 18,
    backgroundColor: "rgba(91,37,159,0.6)",
    borderRadius: 100,
    opacity: 0.5,
  },
});
