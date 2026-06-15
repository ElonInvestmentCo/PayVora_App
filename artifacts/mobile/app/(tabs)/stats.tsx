import { Feather } from "@expo/vector-icons";
import React from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Svg, { Defs, LinearGradient as SvgGradient, Path, Stop, Circle } from "react-native-svg";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { TransactionItem } from "@/components/TransactionItem";
import { useWallet } from "@/context/WalletContext";

function StatsChart() {
  const width = 310;
  const height = 120;
  const points = [
    { x: 0, y: 90 },
    { x: 50, y: 75 },
    { x: 100, y: 85 },
    { x: 155, y: 35 },
    { x: 200, y: 55 },
    { x: 260, y: 40 },
    { x: 310, y: 60 },
  ];

  const pathD = points.reduce((acc, p, i) => {
    if (i === 0) return `M ${p.x} ${p.y}`;
    const prev = points[i - 1];
    const cx1 = prev.x + (p.x - prev.x) / 3;
    const cy1 = prev.y;
    const cx2 = prev.x + (2 * (p.x - prev.x)) / 3;
    const cy2 = p.y;
    return `${acc} C ${cx1} ${cy1}, ${cx2} ${cy2}, ${p.x} ${p.y}`;
  }, "");

  const fillPath = `${pathD} L ${width} ${height} L 0 ${height} Z`;
  const highlightX = 155;
  const highlightY = 35;

  return (
    <View style={chartStyles.container}>
      <Svg width={width} height={height}>
        <Defs>
          <SvgGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor="#8438FF" stopOpacity="0.5" />
            <Stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
          </SvgGradient>
        </Defs>
        <Path d={fillPath} fill="url(#chartGrad)" />
        <Path d={pathD} stroke="#8438FF" strokeWidth={2} fill="none" />
        <Circle cx={highlightX} cy={highlightY} r={5} fill="#8438FF" stroke="#FFFFFF" strokeWidth={1.5} />
      </Svg>
      <View style={chartStyles.tooltip}>
        <Text style={chartStyles.tooltipText}>$ 2100</Text>
      </View>
    </View>
  );
}

const chartStyles = StyleSheet.create({
  container: {
    position: "relative",
    width: 310,
  },
  tooltip: {
    position: "absolute",
    top: 10,
    left: 135,
    backgroundColor: "#8438FF",
    borderRadius: 7,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  tooltipText: {
    fontFamily: "Quicksand_500Medium",
    fontSize: 12,
    color: "#FFFFFF",
  },
});

export default function StatsScreen() {
  const insets = useSafeAreaInsets();
  const { transactions, totalBalance } = useWallet();
  const topPadding = Platform.OS === "web" ? 67 : insets.top;

  const months = ["Oct", "Nov", "Dec", "Jan", "Feb"];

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
        <Text style={styles.title}>Income Stats</Text>
        <TouchableOpacity style={styles.dateRow}>
          <Text style={styles.dateText}>Oct - Feb</Text>
          <Feather name="chevron-down" size={16} color="#60708F" />
        </TouchableOpacity>
      </View>

      <View style={styles.monthRow}>
        {months.map((m) => (
          <Text key={m} style={styles.monthLabel}>{m}</Text>
        ))}
      </View>

      <View style={styles.chartContainer}>
        <StatsChart />
      </View>

      <View style={styles.balanceContainer}>
        <Text style={styles.balanceLabel}>Total Balance</Text>
        <Text style={styles.balanceAmount}>$ {totalBalance.toLocaleString()}</Text>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Transaction</Text>
        <TouchableOpacity>
          <Text style={styles.latestText}>Latest</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.transactionList}>
        {transactions.map((t) => (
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
    marginBottom: 12,
  },
  title: {
    fontFamily: "Rubik_500Medium",
    fontSize: 20,
    color: "#130138",
  },
  dateRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  dateText: {
    fontFamily: "Quicksand_500Medium",
    fontSize: 13,
    color: "#60708F",
  },
  monthRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  monthLabel: {
    fontFamily: "Quicksand_500Medium",
    fontSize: 12,
    color: "#8B98B1",
  },
  chartContainer: {
    alignItems: "center",
    marginBottom: 24,
  },
  balanceContainer: {
    alignItems: "center",
    marginBottom: 24,
  },
  balanceLabel: {
    fontFamily: "Quicksand_500Medium",
    fontSize: 13,
    color: "#8B98B1",
    marginBottom: 4,
  },
  balanceAmount: {
    fontFamily: "Rubik_700Bold",
    fontSize: 32,
    color: "#130138",
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  sectionTitle: {
    fontFamily: "Quicksand_700Bold",
    fontSize: 16,
    color: "#130138",
  },
  latestText: {
    fontFamily: "Quicksand_500Medium",
    fontSize: 13,
    color: "#8438FF",
  },
  transactionList: {
    gap: 4,
  },
});
