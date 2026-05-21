import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Zap, Settings, Crown } from "lucide-react-native";

export default function HomeScreen() {
  const router = useRouter();
  return (
    <SafeAreaView className="flex-1 bg-dark">
      <ScrollView className="px-5 pt-6">
        <View className="flex-row items-center justify-between mb-6">
          <Text className="text-2xl font-bold text-white">SparkRitual</Text>
          <TouchableOpacity onPress={() => router.push("/settings")} className="p-2 bg-white/10 rounded-full">
            <Settings size={20} color="#fff" />
          </TouchableOpacity>
        </View>
        <View className="bg-card rounded-2xl p-5 mb-4 border border-white/10">
          <Text className="text-primary font-semibold mb-1">Welcome</Text>
          <Text className="text-white/80 text-base leading-relaxed">AI narrates your daily priorities and overdue tasks as a personalized 3-minute morning podcast episode.</Text>
        </View>
        <TouchableOpacity
          onPress={() => router.push("/paywall")}
          className="bg-primary/20 border border-primary/40 rounded-2xl p-5 mb-4 flex-row items-center"
        >
          <Crown size={24} color="#F59E0B" />
          <View className="ml-3 flex-1">
            <Text className="text-primary font-semibold text-lg">Go Premium</Text>
            <Text className="text-white/70 text-sm">Unlock advanced features and sync.</Text>
          </View>
        </TouchableOpacity>
        <View className="bg-card rounded-2xl p-5 border border-white/10">
          <View className="flex-row items-center mb-2">
            <Zap size={18} color="#F59E0B" />
            <Text className="text-white font-semibold ml-2">Core Feature</Text>
          </View>
          <Text className="text-white/70 text-sm">Mobile app solving ai + personalization + productivity dominate 2026 app trends; audio content consumption surges as screen fatigue peaks. with modern productivity UX.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
