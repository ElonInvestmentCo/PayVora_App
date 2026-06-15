import { Redirect } from "expo-router";
import React from "react";
import { useWallet } from "@/context/WalletContext";

export default function Index() {
  const { isLoggedIn } = useWallet();
  if (isLoggedIn) {
    return <Redirect href="/(tabs)/" />;
  }
  return <Redirect href="/login" />;
}
