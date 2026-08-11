import { useLocalSearchParams, useRouter } from "expo-router";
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
import api from "./utils/crud-api";

const EditPhone = () => {
  const { id, name, sect, tel } = useLocalSearchParams();
  const [newName, setNewName] = useState(name);
  const [newSect, setNewSect] = useState(sect);
  const [newTel, setNewTel] = useState(tel);
  const router = useRouter();

  const updatePhone = async () => {
    if (newName === "" || newSect === "" || newTel === "") {
      Alert.alert("⚠️ กรุณากรอกข้อมูลให้ครบถ้วน", "Please fill in all fields.");
      return;
    }
    try {
      await api.put("phones/" + id, {
        name: newName,
        sect: newSect,
        tel: newTel,
      });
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
              value={newName as string}
              onChangeText={setNewName}
              placeholder="Enter student name"
              placeholderTextColor="#93c5fd"
            />
          </View>

          {/* Section Radio */}
          <View className="mb-5">
            <Text className="text-blue-200 text-sm font-semibold mb-3 uppercase tracking-wider">
              Section
            </Text>
            <RadioButton.Group value={newSect as string} onValueChange={setNewSect}>
              <View className="flex-row gap-4">
                {/* CED */}
                <TouchableOpacity
                  onPress={() => setNewSect("CED")}
                  className={`flex-1 flex-row items-center justify-center rounded-xl py-3 border ${
                    newSect === "CED"
                      ? "bg-sky-400 border-sky-300"
                      : "bg-white/10 border-white/20"
                  }`}
                >
                  <RadioButton value="CED" color="#fff" uncheckedColor="#93c5fd" />
                  <Text
                    className={`font-bold text-base ${
                      newSect === "CED" ? "text-white" : "text-blue-200"
                    }`}
                  >
                    CED
                  </Text>
                </TouchableOpacity>

                {/* TCT */}
                <TouchableOpacity
                  onPress={() => setNewSect("TCT")}
                  className={`flex-1 flex-row items-center justify-center rounded-xl py-3 border ${
                    newSect === "TCT"
                      ? "bg-sky-400 border-sky-300"
                      : "bg-white/10 border-white/20"
                  }`}
                >
                  <RadioButton value="TCT" color="#fff" uncheckedColor="#93c5fd" />
                  <Text
                    className={`font-bold text-base ${
                      newSect === "TCT" ? "text-white" : "text-blue-200"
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
              value={newTel as string}
              onChangeText={setNewTel}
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
              onPress={updatePhone}
              className="flex-1 bg-orange-400 rounded-2xl py-4 items-center shadow-lg"
            >
              <Text className="text-white font-bold text-base">💾 Update Info</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

export default EditPhone;
