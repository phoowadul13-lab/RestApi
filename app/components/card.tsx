import { Link } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";
import api from "../utils/crud-api";

export default function Card(props) {

  const delPhone = async (id: string) => {
    try {
      const res = await api.delete("phones/" + id);
      props.refresh();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <View className="bg-white/10 rounded-2xl p-4 border border-white/20">
      {/* Student Info */}
      <View className="mb-3">
        <Text className="text-white text-xl font-bold">{props.phone.name}</Text>
        <View className="flex-row items-center mt-1 gap-2">
          <View className="bg-sky-400 rounded-full px-3 py-0.5">
            <Text className="text-white text-xs font-semibold">
              {props.phone.sect}
            </Text>
          </View>
        </View>
        <Text className="text-blue-200 mt-2 text-sm">
          📞 {props.phone.tel}
        </Text>
      </View>

      {/* Action Buttons */}
      <View className="flex-row gap-2">
        <Link
          href={{
            pathname: "/editPhone",
            params: {
              id: props.phone.id,
              name: props.phone.name,
              sect: props.phone.sect,
              tel: props.phone.tel,
            },
          }}
          push
          asChild
        >
          <TouchableOpacity className="flex-1 bg-amber-400 rounded-xl py-2 items-center">
            <Text className="text-white font-bold text-sm">✏️  Edit</Text>
          </TouchableOpacity>
        </Link>

        <TouchableOpacity
          onPress={() => delPhone(props.phone.id)}
          className="flex-1 bg-red-500 rounded-xl py-2 items-center"
        >
          <Text className="text-white font-bold text-sm">🗑️  Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
