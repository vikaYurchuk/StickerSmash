import React from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { useForm, Controller } from "react-hook-form";
import { useRouter, useLocalSearchParams } from "expo-router";


export default function ParticipantBScreen() {
  const { control, handleSubmit } = useForm();
  const router = useRouter();
  const params = useLocalSearchParams();

  const onSubmit = (data: any) => {
    router.push("../components/damage", { participantA: params.participantA, participantB: data });
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Дані про учасника Б</Text>

      {["Ім'я", "Прізвище", "Дата народження", "Телефон", "Модель авто", "Номер авто"].map((label, index) => (
        <View key={index} style={styles.card}>
          <Text style={styles.label}>{label}:</Text>
          <Controller
            control={control}
            name={label.replace(/\s/g, "").toLowerCase()}
            render={({ field }) => <TextInput style={styles.input} placeholder={`Введіть ${label.toLowerCase()}`} {...field} />}
          />
        </View>
      ))}

      <TouchableOpacity style={styles.button} onPress={handleSubmit(onSubmit)}>
        <Text style={styles.buttonText}>Далі</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#f2f2f2" },
  title: { fontSize: 28, fontWeight: "bold", marginBottom: 20, textAlign: "center", color: "#333" },
  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  label: { fontSize: 16, fontWeight: "500", marginBottom: 6 },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 10, fontSize: 16 },
  button: {
    backgroundColor: "#007AFF",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: { color: "#fff", fontSize: 18, fontWeight: "600" },
});
