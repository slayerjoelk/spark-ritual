import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Check, Crown, X } from "lucide-react-native";

const plans = [
  { id: "monthly", name: "Monthly", price: "$9.99/mo", period: "billed monthly" },
  { id: "yearly", name: "Yearly", price: "$79.99/yr", period: "save 33%" },
  { id: "lifetime", name: "Lifetime", price: "$199", period: "one-time" },
];

const features = [
  "Unlimited entries & sync",
  "Priority support",
  "Advanced analytics",
  "Export to CSV / PDF",
  "Biometric lock",
];

export default function PaywallScreen() {
  const router = useRouter();
  const [selected, setSelected] = useState("yearly");

  return (
    <SafeAreaView className="flex-1 bg-dark">
      <View className="px-5 pt-4 flex-row items-center justify-between">
        <Text className="text-white text-lg font-semibold">Go Premium</Text>
        <TouchableOpacity onPress={() => router.back()} className="p-2 bg-white/10 rounded-full">
          <X size={20} color="#fff" />
        </TouchableOpacity>
      </View>

      <ScrollView className="px-5 pt-6">
        <View className="items-center mb-6">
          <View className="bg-primary/20 p-4 rounded-full mb-3">
            <Crown size={32} color="#F59E0B" />
          </View>
          <Text className="text-white text-2xl font-bold mb-1">Unlock SparkRitual Pro</Text>
          <Text className="text-white/60 text-center">Get the most out of your app.</Text>
        </View>

        {plans.map((plan) => (
          <TouchableOpacity
            key={plan.id}
            onPress={() => setSelected(plan.id)}
            className={
              "rounded-2xl p-4 mb-3 border flex-row items-center justify-between " +
              (selected === plan.id ? "bg-primary/20 border-primary" : "bg-card border-white/10")
            }
          >
            <View>
              <Text className={selected === plan.id ? "text-base font-semibold text-primary" : "text-base font-semibold text-white"}>{plan.name}</Text>
              <Text className="text-white/50 text-sm">{plan.period}</Text>
            </View>
            <Text className="text-white text-lg font-bold">{plan.price}</Text>
          </TouchableOpacity>
        ))}

        <View className="bg-card rounded-2xl p-5 border border-white/10 mt-2 mb-6">
          {features.map((f, i) => (
            <View key={i} className="flex-row items-center py-2">
              <Check size={16} color="#22C55E" />
              <Text className="text-white/80 ml-3 text-sm">{f}</Text>
            </View>
          ))}
        </View>

        <TouchableOpacity className="bg-primary rounded-2xl py-4 items-center mb-4">
          <Text className="text-dark font-bold text-base">Continue</Text>
        </TouchableOpacity>

        <Text className="text-white/40 text-xs text-center mb-6">
          Subscriptions auto-renew. Manage in Settings.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}