import { registerApi } from "@/api/auth";
import { styles } from "@/styles/styles";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { Alert, Pressable, Text, TextInput, View } from "react-native";

export default function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [hidePassword, setHidePassword] = useState(true);
  const [hideConfirmPassword, setHideConfirmPassword] = useState(true);

  const handleRegister = async () => {
    if (!username || !email || !phone || !password || !confirmPassword) {
      Alert.alert("Error", "All fields required");
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match");
      return;
    }

    try {
      const res = await registerApi(username, email, phone, password);
      Alert.alert("Success", res.data.message);
      router.replace("/login");
    } catch (err: any) {
      Alert.alert(
        "Register Failed",
        err.response?.data?.message || "Server error"
      );
    }
  };

  return (
    <View style={styles.authContainer}>
      <Text style={styles.authTitle}>Register</Text>

      <TextInput
        placeholder="Username"
        value={username}
        onChangeText={setUsername}
        style={styles.authInput}
      />

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.authInput}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        placeholder="Phone Number"
        value={phone}
        onChangeText={setPhone}
        style={styles.authInput}
        keyboardType="phone-pad"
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

      <View style={styles.passwordContainer}>
        <TextInput
          placeholder="Confirm Password"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry={hideConfirmPassword}
          style={styles.passwordInput}
        />
        <Pressable onPress={() => setHideConfirmPassword(!hideConfirmPassword)}>
          <Ionicons
            name={hideConfirmPassword ? "eye-off-outline" : "eye-outline"}
            size={22}
            color="gray"
          />
        </Pressable>
      </View>

      <Pressable style={styles.authButton} onPress={handleRegister}>
        <Text style={styles.authButtonText}>Register</Text>
      </Pressable>

      <Pressable onPress={() => router.push("/login")}>
        <Text style={styles.authLink}>Existing User? Login</Text>
      </Pressable>
    </View>
  );
}