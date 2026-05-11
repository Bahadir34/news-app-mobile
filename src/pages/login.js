import {
  Dimensions,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
const { width, height } = Dimensions.get("screen");

const LoginPage = () => {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View
        style={{
          alignItems: "center",
          justifyContent: "center",
          marginTop: 50,
        }}
      >
        <Text style={{ fontSize: 25, fontWeight: "bold" }}>
          <Text style={{ fontSize: 25, fontWeight: 200 }}>last</Text>NEWS
        </Text>
      </View>

      <View style={{ gap: 15, marginTop: 35 }}>
        <TextInput
          style={{
            marginInline: 10,
            borderWidth: 2,
            borderColor: "red",
            borderRadius: 20,
            padding: 10,
            textAlign: "center",
          }}
          placeholder="Username"
          placeholderTextColor={"#aaa"}
        />
        <TextInput
          placeholder="Password"
          placeholderTextColor={"#aaa"}
          style={{
            marginInline: 10,
            borderWidth: 2,
            borderColor: "red",
            borderRadius: 20,
            padding: 10,
            textAlign: "center",
          }}
          secureTextEntry
          autoCorrect={false}
          autoCapitalize={"none"}
          autoComplete="off"
        />
        <TouchableOpacity
          style={{
            marginInline: 10,
            borderWidth: 2,
            borderColor: "red",
            borderRadius: 20,
          }}
        >
          <Text style={{ textAlign: "center", padding: 15, fontSize: 20 }}>
            Login
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default LoginPage;

const styles = StyleSheet.create({});
