import { View, Text, Button } from "react-native";
export default function HomeScreen({ navigation }) {
return (
<View style={{ flex: 1, justifyContent: "center", alignItems: "center", gap: 12 }}>
<Text style={{ fontSize: 22 }}>Home</Text>
<Button
title="Ir para Detalhes"
onPress={() =>
navigation.navigate("Details", { id: 2026, nome: "Caderno" })
}
/>
<Button title="Sobre" onPress={() => navigation.navigate("About")} />
<Button
title="Detalhes sem identificador"
onPress={() => navigation.navigate("Details")}
/>
</View>
);
}
