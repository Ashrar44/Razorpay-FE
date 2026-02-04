import { loginApi } from "@/api/auth";
import { styles } from "@/styles/styles";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Alert, Pressable, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Login() {
  const [usernameOrEmail, setUsernameOrEmail] = useState("");
  const [password, setPassword] = useState("");
  const [hidePassword, setHidePassword] = useState(true);
  const [loading, setLoading] = useState<boolean>(false);

  const handleLogin = async () => {
  if (usernameOrEmail.trim() === "" || password.trim() === "") {
    Alert.alert("Error", "Username/Email and password required");
    return;
  }

  try {
    setLoading(true);
    const res = await loginApi(usernameOrEmail.trim(), password);
    await AsyncStorage.setItem("token", res.data.token);
    await AsyncStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
    );
    await AsyncStorage.setItem(
        "user_id",
        res.data.user.user_id
    );
    router.replace({
      pathname: "/home",
      params: { userName: res.data.user.name },
    });
  } catch (err: any) {
      Alert.alert("Error", "Login failed");
  } finally {
    setLoading(false);
  }
};


  return (
    <View style={styles.authContainer}>
      <Text style={styles.authTitle}>Login</Text>

      <TextInput
        placeholder="Username or Email"
        value={usernameOrEmail}
        onChangeText={setUsernameOrEmail}
        style={styles.authInput}
      />

      <View style={styles.passwordContainer}>
  <TextInput
    placeholder="Password"
    value={password}
    onChangeText={setPassword}
    secureTextEntry={hidePassword}
    style={styles.passwordInput}
  />

  <Pressable onPress={() => setHidePassword(!hidePassword)}>
    <Ionicons
      name={hidePassword ? "eye-off-outline" : "eye-outline"}
      size={22}
      color="gray"
    />
  </Pressable>
</View>

  <TouchableOpacity
  style={[styles.authButton, loading && { opacity: 0.7 }]}
  onPress={handleLogin}
  disabled={loading}>
  {loading ? (
    <ActivityIndicator size="small" color="#fff" />
  ) : (
    <Text style={styles.authButtonText}>Login</Text>
  )}
 </TouchableOpacity>

      <Pressable onPress={() => router.push("/register")}>
        <Text style={styles.authLink}>New user? Register</Text>
      </Pressable>
    </View>
  );
}