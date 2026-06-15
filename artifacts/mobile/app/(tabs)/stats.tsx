import React from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Svg, {
  Defs,
  LinearGradient as SvgGradient,
  Path,
  Stop,
  Circle,
} from "react-native-svg";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { TransactionItem } from "@/components/TransactionItem";
import { useWallet } from "@/context/WalletContext";

function ChevronDownIcon() {
  return (
    <Svg width={20} height={20} viewBox="0 0 20 20" fill="none">
      <Path
        d="M5 7.5L10 12.5L15 7.5"
        stroke="#60708F"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function StatsChart() {
  const width = 291.5;
  const height = 111;
  const points = [
    { x: 0, y: 87 },
    { x: 58, y: 72 },
    { x: 116, y: 80 },
    { x: 145.75, y: 43 },
    { x: 203, y: 58 },
    { x: 291.5, y: 60 },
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

  const dotX = 145.75;
  const dotY = 43;

  return (
    <View style={chartStyles.container}>
      <Svg width={width} height={height}>
        <Defs>
          <SvgGradient id="chartGrad" x1="0.666" y1="0.028" x2="0.334" y2="0.972">
            <Stop offset="0.141" stopColor="#8438FF" stopOpacity="0.5" />
            <Stop offset="0.9243" stopColor="#FFFFFF" stopOpacity="0" />
          </SvgGradient>
        </Defs>
        <Path d={fillPath} fill="url(#chartGrad)" />
        <Path d={pathD} stroke="#8438FF" strokeWidth={2} fill="none" />
        <Circle cx={dotX} cy={dotY} r={5} fill="#8438FF" stroke="#FFFFFF" strokeWidth={1} />
      </Svg>

      <View style={chartStyles.tooltipWrapper}>
        <View style={chartStyles.tooltipRect}>
          <Text style={chartStyles.tooltipText}>$ 2,100</Text>
        </View>
        <View style={chartStyles.tooltipArrow} />
      </View>
    </View>
  );
}

const chartStyles = StyleSheet.create({
  container: {
    position: "relative",
    width: 291.5,
    height: 111,
  },
  tooltipWrapper: {
    position: "absolute",
    top: 0,
    left: 116,
    alignItems: "center",
  },
  tooltipRect: {
    width: 60.3,
    height: 28.78,
    backgroundColor: "#8438FF",
    borderRadius: 7,
    justifyContent: "center",
    alignItems: "center",
  },
  tooltipText: {
    fontFamily: "Quicksand_500Medium",
    fontSize: 12,
    color: "#FFFFFF",
  },
  tooltipArrow: {
    width: 10.7,
    height: 10.7,
    backgroundColor: "#8438FF",
    borderRadius: 1.6,
    transform: [{ rotate: "45deg" }],
    marginTop: -6,
  },
});

export default function StatsScreen() {
  const insets = useSafeAreaInsets();
  const { transactions, totalBalance } = useWallet();
  const topPadding = Platform.OS === "web" ? 67 : insets.top;

  const months = [
    { label: "Oct", active: false },
    { label: "Nov", active: false },
    { label: "Dec", active: true },
    { label: "Jan", active: false },
    { label: "Feb", active: false },
  ];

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
          <ChevronDownIcon />
        </TouchableOpacity>
      </View>

      <View style={styles.chartContainer}>
        <StatsChart />
      </View>

      <View style={styles.monthRow}>
        {months.map((m) => (
          <Text
            key={m.label}
            style={[styles.monthLabel, m.active && styles.monthLabelActive]}
          >
            {m.label}
          </Text>
        ))}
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
    marginBottom: 16,
  },
  title: {
    fontFamily: "Rubik_500Medium",
    fontSize: 18,
    lineHeight: 21,
    letterSpacing: 0.09,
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
    lineHeight: 16,
    letterSpacing: 0.065,
    textAlign: "center",
    color: "#60708F",
  },
  chartContainer: {
    alignItems: "center",
    marginBottom: 8,
  },
  monthRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 24,
    width: 291.5,
    alignSelf: "center",
  },
  monthLabel: {
    fontFamily: "Quicksand_500Medium",
    fontSize: 13,
    lineHeight: 16,
    letterSpacing: 0.065,
    color: "#8B98B1",
  },
  monthLabelActive: {
    color: "#60708F",
  },
  balanceContainer: {
    alignItems: "center",
    marginBottom: 24,
  },
  balanceLabel: {
    fontFamily: "Quicksand_500Medium",
    fontSize: 16,
    lineHeight: 20,
    letterSpacing: 0.08,
    color: "#8B98B1",
    marginBottom: 4,
  },
  balanceAmount: {
    fontFamily: "Rubik_500Medium",
    fontSize: 36,
    lineHeight: 43,
    color: "#9038FF",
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
