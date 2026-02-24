import React, { useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";

export default function HelpRequest() {
  const [message, setMessage] = useState("");

  const handlePress = () => {
    // For now, just simulate a voice message
    setMessage("I need food assistance");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Voice of Hope</Text>

      <Button title="🎤 Speak Your Request" onPress={handlePress} />

      {message !== "" && <Text style={styles.output}>{message}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
  },
  output: {
    marginTop: 20,
    fontSize: 18,
  },
});
