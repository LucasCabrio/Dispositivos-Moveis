import { View, Text, Button } from "react-native";

export default function DetailsScreen({ route, navigation }) {
  const { id, nome } = route.params || {};

  return (
    <View
      style={{ flex: 1, justifyContent: "center", alignItems: "center", gap: 12 }}
    >
      <Text style={{ fontSize: 22 }}>
        {id === undefined
          ? "Identificador não informado"
          : `Detalhes do item: ${id}`}
      </Text>
      {nome !== undefined && <Text style={{ fontSize: 22 }}>Nome: {nome}</Text>}
      <Button title="Voltar" onPress={() => navigation.goBack()} />
    </View>
  );
}
