import { View, Text, StyleSheet, SafeAreaView, Button } from "react-native";
import Card from "../components/Card";
import { useLayout } from "../utils/layout";

export default function HomeScreen() {
  const { isCompact } = useLayout();

  return (
    <SafeAreaView style={styles.safe}>
      <Text style={styles.title}>
        {isCompact ? "Modo Compacto" : "Modo Regular"}
      </Text>

      <View
        style={[
          styles.cards,
          { flexDirection: isCompact ? "column" : "row" },
        ]}
      >
        <Card title="Tarjeta 1" />
        <Card title="Tarjeta 2" />
      </View>

      <View style={{ width: isCompact ? "100%" : "50%" }}>
        <Button title="Continuar" />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    padding: 16,
  },
  title: {
    fontSize: 24,
    marginBottom: 16,
    textAlign: "center",
  },
  cards: {
    flex: 1,
    justifyContent: "center",
  },
});
