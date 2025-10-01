import { useState } from "react";
import { Button, Pressable, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";

export default function Modal() {
  const router = useRouter();
  const [pressCount, setPressCount] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Native Modal Screen</Text>
      <Text style={styles.subtitle}>
        This Pressable is inside a native modal (using react-native-screens)
      </Text>

      <Pressable
        style={({ pressed }) => [
          styles.button,
          pressed && styles.buttonPressed,
        ]}
        onPress={() => setPressCount(pressCount + 1)}
      >
        <Text style={styles.buttonText}>Press me! (Count: {pressCount})</Text>
      </Pressable>

      <Text style={styles.note}>
        On Android device, this Pressable may not work properly ❌
      </Text>

      <Button title="Close Modal" onPress={() => router.back()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    color: "#666",
    marginBottom: 20,
    textAlign: "center",
  },
  button: {
    backgroundColor: "#2196f3",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    marginVertical: 10,
    minWidth: 200,
    alignItems: "center",
  },
  buttonPressed: {
    backgroundColor: "#1976d2",
    transform: [{ scale: 0.98 }],
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  note: {
    fontSize: 12,
    color: "#f44336",
    marginTop: 10,
    marginBottom: 20,
    textAlign: "center",
    fontStyle: "italic",
  },
});

