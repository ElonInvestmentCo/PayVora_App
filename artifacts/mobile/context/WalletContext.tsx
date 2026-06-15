import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useState } from "react";

export interface Card {
  id: string;
  name: string;
  bank: string;
  account: string;
  status: "Active" | "Inactive";
  valid: string;
  type: "VISA" | "Mastercard";
  balance: number;
}

export interface Transaction {
  id: string;
  name: string;
  category: string;
  amount: number;
  date: string;
  type: "income" | "expense";
  logo: string;
}

export interface Notification {
  id: string;
  title: string;
  category: string;
  date: string;
  type: "income" | "expense";
  isNew: boolean;
}

interface WalletContextType {
  isLoggedIn: boolean;
  userName: string;
  cards: Card[];
  transactions: Transaction[];
  notifications: Notification[];
  totalBalance: number;
  login: (username: string) => Promise<void>;
  logout: () => Promise<void>;
  addCard: () => void;
  deleteCard: (id: string) => void;
}

const defaultCards: Card[] = [
  {
    id: "1",
    name: "Jaka mambang",
    bank: "Mabank",
    account: ".... .... .... 2138",
    status: "Active",
    valid: "2020 - 2025",
    type: "VISA",
    balance: 1234,
  },
];

const defaultTransactions: Transaction[] = [
  { id: "1", name: "Netflix", category: "Month subscription", amount: -12, date: "29 June 2021", type: "expense", logo: "N" },
  { id: "2", name: "Paypal", category: "Tax", amount: -10, date: "29 June 2021", type: "expense", logo: "P" },
  { id: "3", name: "Paylater", category: "Buy item", amount: -2, date: "28 June 2021", type: "expense", logo: "PL" },
  { id: "4", name: "Transfer", category: "Pay debt", amount: 100, date: "29 June 2021", type: "income", logo: "T" },
];

const defaultNotifications: Notification[] = [
  { id: "1", title: "You received Rp 100.000 from Alexandr Gibson Jogja", category: "Pay debt", date: "29 June 2021, 7.14 PM", type: "income", isNew: true },
  { id: "2", title: "You spent Rp 32.000 for Coffe Cetar back Tugu Sentral", category: "Buy drink", date: "29 June 2021, 9.02 AM", type: "expense", isNew: true },
  { id: "3", title: "You spent Rp 210.000 for pay Tokosbla ijo mera", category: "Buy items", date: "28 June 2021, 8.32 PM", type: "expense", isNew: false },
  { id: "4", title: "You spent Rp 210.000 for pay Tokosbla ijo mera", category: "Buy items", date: "28 June 2021, 8.32 PM", type: "expense", isNew: false },
  { id: "5", title: "You spent Rp 210.000 for pay Tokosbla ijo mera", category: "Buy items", date: "28 June 2021, 8.32 PM", type: "expense", isNew: false },
];

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export function WalletProvider({ children }: { children: React.ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("Jaka");
  const [cards, setCards] = useState<Card[]>(defaultCards);
  const [transactions] = useState<Transaction[]>(defaultTransactions);
  const [notifications] = useState<Notification[]>(defaultNotifications);

  const totalBalance = cards.reduce((sum, c) => sum + c.balance, 0) + 12014;

  useEffect(() => {
    AsyncStorage.getItem("isLoggedIn").then((val) => {
      if (val === "true") setIsLoggedIn(true);
    });
    AsyncStorage.getItem("userName").then((val) => {
      if (val) setUserName(val);
    });
  }, []);

  const login = async (username: string) => {
    await AsyncStorage.setItem("isLoggedIn", "true");
    await AsyncStorage.setItem("userName", username || "Jaka");
    setUserName(username || "Jaka");
    setIsLoggedIn(true);
  };

  const logout = async () => {
    await AsyncStorage.setItem("isLoggedIn", "false");
    setIsLoggedIn(false);
  };

  const addCard = () => {
    const newCard: Card = {
      id: Date.now().toString(),
      name: userName,
      bank: "Mabank",
      account: ".... .... .... " + Math.floor(1000 + Math.random() * 9000),
      status: "Active",
      valid: "2024 - 2029",
      type: "VISA",
      balance: 0,
    };
    setCards((prev) => [...prev, newCard]);
  };

  const deleteCard = (id: string) => {
    setCards((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <WalletContext.Provider
      value={{ isLoggedIn, userName, cards, transactions, notifications, totalBalance, login, logout, addCard, deleteCard }}
    >
      {children}
    </WalletContext.Provider>
  );
}

export function useWallet() {
  const ctx = useContext(WalletContext);
  if (!ctx) throw new Error("useWallet must be used within WalletProvider");
  return ctx;
}
