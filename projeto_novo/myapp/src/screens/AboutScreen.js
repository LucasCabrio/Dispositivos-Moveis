import { View, Text, Button } from "react-native";

export default function AboutScreen({ navigation }) {
return (
<View style={{ flex: 1, justifyContent: "center", alignItems: "center", gap: 12 }}>
<Text style={{ fontSize: 22 }}>Sobre o aplicativo</Text>
<Button title="Voltar" onPress={() => navigation.goBack()} />
</View>
);
}
