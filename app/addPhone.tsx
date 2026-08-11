import api from "./utils/crud-api";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Alert,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { RadioButton } from "react-native-paper";
import { v4 as uuidv4 } from "uuid";

export default function AddPhone() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [sect, setSect] = useState("");
  const [tel, setTel] = useState("");

  const addPhone = async () => {
    if (name === "" || sect === "" || tel === "") {
      Alert.alert("⚠️ กรุณากรอกข้อมูลให้ครบถ้วน", "Please fill in all fields.");
      return;
    }
    const phone = {
      id: uuidv4(),
      name,
      sect,
      tel,
    };
    try {
      await api.post("phones", phone);
      setName("");
      setSect("");
      setTel("");
      router.navigate("/");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <ScrollView className="flex-1 bg-blue-900">
      <View className="px-6 py-8">
        {/* Form Card */}
        <View className="bg-white/10 rounded-3xl p-6 border border-white/20">

          {/* Name Field */}
          <View className="mb-5">
            <Text className="text-blue-200 text-sm font-semibold mb-2 uppercase tracking-wider">
              Student Name
            </Text>
            <TextInput
              className="bg-white/20 border border-white/30 rounded-xl px-4 py-3 text-white text-base"
              value={name}
              onChangeText={setName}
              placeholder="Enter student name"
              placeholderTextColor="#93c5fd"
            />
          </View>

          {/* Section Radio */}
          <View className="mb-5">
            <Text className="text-blue-200 text-sm font-semibold mb-3 uppercase tracking-wider">
              Section
            </Text>
            <RadioButton.Group value={sect} onValueChange={setSect}>
              <View className="flex-row gap-4">
                {/* CED */}
                <TouchableOpacity
                  onPress={() => setSect("CED")}
                  className={`flex-1 flex-row items-center justify-center rounded-xl py-3 border ${
                    sect === "CED"
                      ? "bg-sky-400 border-sky-300"
                      : "bg-white/10 border-white/20"
                  }`}
                >
                  <RadioButton value="CED" color="#fff" uncheckedColor="#93c5fd" />
                  <Text
                    className={`font-bold text-base ${
                      sect === "CED" ? "text-white" : "text-blue-200"
                    }`}
                  >
                    CED
                  </Text>
                </TouchableOpacity>

                {/* TCT */}
                <TouchableOpacity
                  onPress={() => setSect("TCT")}
                  className={`flex-1 flex-row items-center justify-center rounded-xl py-3 border ${
                    sect === "TCT"
                      ? "bg-sky-400 border-sky-300"
                      : "bg-white/10 border-white/20"
                  }`}
                >
                  <RadioButton value="TCT" color="#fff" uncheckedColor="#93c5fd" />
                  <Text
                    className={`font-bold text-base ${
                      sect === "TCT" ? "text-white" : "text-blue-200"
                    }`}
                  >
                    TCT
                  </Text>
                </TouchableOpacity>
              </View>
            </RadioButton.Group>
          </View>

          {/* Tel Field */}
          <View className="mb-6">
            <Text className="text-blue-200 text-sm font-semibold mb-2 uppercase tracking-wider">
              Phone Number
            </Text>
            <TextInput
              className="bg-white/20 border border-white/30 rounded-xl px-4 py-3 text-white text-base"
              value={tel}
              onChangeText={setTel}
              placeholder="Enter phone number"
              placeholderTextColor="#93c5fd"
              keyboardType="phone-pad"
            />
          </View>

          {/* Buttons */}
          <View className="flex-row gap-3">
            <TouchableOpacity
              onPress={() => router.back()}
              className="flex-1 bg-white/20 border border-white/30 rounded-2xl py-4 items-center"
            >
              <Text className="text-white font-bold text-base">Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={addPhone}
              className="flex-1 bg-sky-400 rounded-2xl py-4 items-center shadow-lg"
            >
              <Text className="text-white font-bold text-base">＋ Add Phone</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
