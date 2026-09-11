import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "./src/screens/HomeScreen";
import DetailsScreen from "./src/screens/DetailsScreen";
import AboutScreen from "./src/screens/AboutScreen";
const Stack = createNativeStackNavigator();
export default function App() {
return (
<NavigationContainer>
<Stack.Navigator
initialRouteName="Home"
screenOptions={{
headerStyle: { backgroundColor: "#123B6D" },
headerTintColor: "#FFFFFF",
}}
>
<Stack.Screen
name="Home"
component={HomeScreen}
options={{ title: "Início" }}
/>
<Stack.Screen
name="Details"
component={DetailsScreen}
options={{ title: "Detalhes" }}
/>
<Stack.Screen
name="About"
component={AboutScreen}
options={{ title: "Sobre" }}
/>
</Stack.Navigator>
</NavigationContainer>
);
}
