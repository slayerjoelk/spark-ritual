import { View, Text, TouchableOpacity, ScrollView, Switch } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useState } from "react";
import { ArrowLeft, Bell, Shield, Crown, Palette, LogOut } from "lucide-react-native";

export default function SettingsScreen() {
  const router = useRouter();
  const [notifications, setNotifications] = useState(true);
  const [biometrics, setBiometrics] = useState(false);
  const Row = ({ icon: Icon, label, value, onPress, toggle }: any) => (
    <TouchableOpacity
      onPress={onPress}
      className="flex-row items-center justify-between py-4 border-b border-white/5"
    >
      <View className="flex-row items-center">
        <Icon size={18} color="#9CA3AF" />
        <Text className="text-white ml-3 text-base">{label}</Text>
      </View>
      {toggle !== undefined ? (
        <Switch value={toggle} onValueChange={onPress} trackColor={{ false: "#374151", true: "#F59E0B" }} />
      ) : (
        <Text className="text-white/50">{value || "›"}</Text>
      )}
    </TouchableOpacity>
  );
  return (
    <SafeAreaView className="flex-1 bg-dark">
      <View className="px-5 pt-4 flex-row items-center mb-4">
        <TouchableOpacity onPress={() => router.back()} className="p-2 bg-white/10 rounded-full">
          <ArrowLeft size={20} color="#fff" />
        </TouchableOpacity>
        <Text className="text-white text-lg font-semibold ml-3">Settings</Text>
      </View>
      <ScrollView className="px-5">
        <View className="bg-card rounded-2xl px-4 border border-white/10 mb-4">
          <Row icon={Bell} label="Notifications" toggle={notifications} onPress={() => setNotifications(!notifications)} />
          <Row icon={Shield} label="Biometric Lock" toggle={biometrics} onPress={() => setBiometrics(!biometrics)} />
          <Row icon={Palette} label="Theme" value="Dark" />
        </View>
        <View className="bg-card rounded-2xl px-4 border border-white/10 mb-4">
          <Row icon={Crown} label="Premium" value="Free" onPress={() => router.push("/paywall")} />
        </View>
        <TouchableOpacity className="bg-red-500/10 border border-red-500/20 rounded-2xl py-4 items-center mt-2">
          <Text className="text-red-400 font-semibold">Sign Out</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
