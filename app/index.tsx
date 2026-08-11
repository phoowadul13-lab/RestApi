import Card from "./components/card";
import api from "./utils/crud-api";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { FlatList, Pressable, Text, View, StatusBar } from "react-native";

export default function Index() {
  const [data, setData] = useState([]);

  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    try {
      const response = await api.get("phones");
      setData(response.data);
    } catch (err) {
      console.log("ERROR", err);
    }
  };

  return (
    <View className="flex-1 bg-blue-900">
      <StatusBar barStyle="light-content" backgroundColor="#1e3a8a" />

      {/* Header Section */}
      <View className="px-6 pt-16 pb-8 items-center">
        <Text className="text-4xl font-bold text-white tracking-wide">
          📱 Student Phones
        </Text>
        <Text className="text-blue-200 mt-2 text-base">
          Manage student contacts
        </Text>
      </View>

      {/* Add Button */}
      <View className="px-6 mb-4">
        <Pressable
          onPress={() => router.push("/addPhone")}
          className="bg-sky-400 rounded-2xl py-4 items-center shadow-lg active:opacity-80"
        >
          <Text className="text-white font-bold text-lg">＋  Add New Student</Text>
        </Pressable>
      </View>

      {/* List */}
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 24 }}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View className="h-3" />}
        renderItem={({ item }) => {
          const phone = {
            id: item.id,
            name: item.name,
            sect: item.sect,
            tel: item.tel,
          };
          return <Card phone={phone} refresh={getData} />;
        }}
      />
    </View>
  );
}
