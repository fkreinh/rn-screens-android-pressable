import { useState } from "react";
import { Button, Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { Screen, ScreenStack } from "react-native-screens";

export default function Index() {
  const [modalVisible, setModalVisible] = useState(false);
  const [outsidePressCount, setOutsidePressCount] = useState(0);
  const [insidePressCount, setInsidePressCount] = useState(0);

  return (
    <View style={styles.fullContainer}>
      <View style={styles.container}>
        <Text style={styles.title}>Outside Native Stack</Text>
        <Text style={styles.subtitle}>
          This Pressable is outside the native stack container
        </Text>

        <Pressable
          style={({ pressed }) => [
            styles.button,
            styles.buttonOutside,
            pressed && styles.buttonPressed,
          ]}
          onPress={() => setOutsidePressCount(outsidePressCount + 1)}
        >
          <Text style={styles.buttonText}>
            Press me! (Count: {outsidePressCount})
          </Text>
        </Pressable>

        <Text style={styles.note}>This Pressable should work ✅</Text>

        <Button
          title="Open Modal with Native Stack"
          onPress={() => setModalVisible(true)}
        />
      </View>

      <Modal
        visible={modalVisible}
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <ScreenStack style={styles.screenStack}>
          <Screen
            style={styles.screen}
            stackPresentation="push"
            activityState={2}
          >
            <View style={styles.container}>
              <Text style={styles.title}>Inside Native Stack (Screen)</Text>
              <Text style={styles.subtitle}>
                This Pressable is inside a react-native-screens Screen component
              </Text>

              <Pressable
                style={({ pressed }) => [
                  styles.button,
                  pressed && styles.buttonPressed,
                ]}
                onPress={() => setInsidePressCount(insidePressCount + 1)}
              >
                <Text style={styles.buttonText}>
                  Press me! (Count: {insidePressCount})
                </Text>
              </Pressable>

              <Text style={styles.note}>
                On Android device, this Pressable may not work properly ❌
              </Text>

              <Button
                title="Close Modal"
                onPress={() => setModalVisible(false)}
              />
            </View>
          </Screen>
        </ScreenStack>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  fullContainer: {
    flex: 1,
  },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#fff",
  },
  screenStack: {
    flex: 1,
  },
  screen: {
    flex: 1,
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
  buttonOutside: {
    backgroundColor: "#4caf50",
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
