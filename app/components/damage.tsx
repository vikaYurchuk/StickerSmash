import React from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { useForm, Controller } from "react-hook-form";
import { Picker } from "@react-native-picker/picker";
import { useRouter, useLocalSearchParams } from "expo-router";

export default function DamageScreen() {
  const { control, handleSubmit } = useForm();
  const router = useRouter();
  const params = useLocalSearchParams();

  const onSubmit = (data: any) => {
    console.log("Повний протокол:", { ...params, damage: data });
    alert("Протокол оформлено! ✅");
    router.push("/models/index"); 
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Вид пошкодження</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Сторона:</Text>
        <Controller
          control={control}
          name="side"
          render={({ field }) => (
            <Picker selectedValue={field.value} onValueChange={field.onChange} style={{height: 50}}>
              <Picker.Item label="Ліва" value="left" />
              <Picker.Item label="Права" value="right" />
              <Picker.Item label="Передня" value="front" />
              <Picker.Item label="Задня" value="back" />
            </Picker>
          )}
        />
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Короткий опис:</Text>
        <Controller control={control} name="description" render={({ field }) => <TextInput style={styles.input} {...field} />} />
      </View>

      <TouchableOpacity style={styles.button} onPress={handleSubmit(onSubmit)}>
        <Text style={styles.buttonText}>Завершити</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#f2f2f2" },
  title: { fontSize: 28, fontWeight: "bold", marginBottom: 20, textAlign: "center", color: "#333" },
  card: { backgroundColor: "#fff", padding: 16, borderRadius: 12, marginBottom: 16, shadowColor: "#000", shadowOpacity: 0.05, shadowOffset: { width: 0, height: 2 }, shadowRadius: 4, elevation: 2 },
  label: { fontSize: 16, fontWeight: "500", marginBottom: 6 },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 10, fontSize: 16 },
  button: { backgroundColor: "#007AFF", padding: 14, borderRadius: 12, alignItems: "center", marginTop: 10 },
  buttonText: { color: "#fff", fontSize: 18, fontWeight: "600" },
});
