import { Text, View } from "react-native";
import "./global.css"
import { Link } from "expo-router";
export default function Index() {
  return (
 <View className="flex-1 items-center justify-center   bg-gray-100">
      <Text className="text-xl font-bold text-blue-500">
        Welcome to Nativewind!
      </Text>
      <Link href="/(Auth)/Signup" className="mt-4 text-lg text-blue-500 bg-white shadow:xl p-3 shadow-gray-300">
        Go to Signup
      </Link>
       <Link href="/(Auth)/Login" className="mt-4 text-lg text-blue-500 bg-white shadow:xl p-3 shadow-gray-300">
        Go to Login
      </Link>
    </View>
  );
}
 