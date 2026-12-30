import { Button } from "@/src/components/ui/button";
import { PasswordField } from "@/src/components/ui/PasswordField";
import { Themes } from "@/src/global";
import { FadeInView } from "@/src/components/ui/FadeInView";
import AsyncStorage from "@react-native-async-storage/async-storage";
import api from "@/src/utils/api";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  ImageBackground,
  Text,
  TextInput,
  View,
  Alert,
  ActivityIndicator,
  Pressable,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ArrowLeft, Mail } from "lucide-react-native";
import BackgroundImage from "../src/assets/images/bg-login.png";
import SmallLogo from "../src/assets/images/SmallLogo.svg";

export default function SignUpParent() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Atenção", "Preencha o email e a senha.");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post("/login", {
        email,
        password,
      });

      const token = response.data.token;

      if (!token) {
        throw new Error("Token não recebido.");
      }

      await AsyncStorage.setItem("@ABCapy:token", token);


      router.replace("/homePage");
    } catch (error: any) {
      console.error(
        "Erro no login:",
        error.response?.data || error.message
      );

      Alert.alert(
        "Erro",
        error.response?.data?.message || "Email ou senha inválidos."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ImageBackground style={{ flex: 1 }} source={BackgroundImage}>
        <Pressable
          onPress={() => (router.canGoBack() ? router.back() : router.replace("/"))}
          accessibilityRole="button"
          accessibilityLabel="Voltar"
          style={{ position: "absolute", top: 10, left: 15, zIndex: 1, padding: 8 }}
        >
          <ArrowLeft color="#333" size={26} />
        </Pressable>
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {/* CABEÇALHO */}
          <FadeInView
            style={{
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <SmallLogo width={100} height={100} />

            <Text
              style={{
                fontSize: 24,
                fontFamily: "Fredoka_700Bold",
                textAlign: "center",
                color: "#32538D",
                marginTop: 50,
              }}
            >
              LOGIN
            </Text>

            <Text
              style={{
                textAlign: "center",
                fontSize: 12,
                fontWeight: "700",
                color: "#4A5F82",
              }}
            >
              Entre para continuar sua jornada!
            </Text>
          </FadeInView>

          {/* FORMULÁRIO */}
          <FadeInView
            delay={200}
            style={{
              flexDirection: "column",
              gap: 12,
              marginTop: 30,
              width: "85%",
            }}
          >
            {/* EMAIL */}
            <Text style={{ color: "#4A5F82", fontWeight: "700", fontSize: 14, marginBottom: 6, marginLeft: 4 }}>Email</Text>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                backgroundColor: "#fff",
                borderRadius: 14,
                borderWidth: 2,
                borderColor: "#CFE6F7",
                paddingHorizontal: 15,
              }}
            >
              <Mail color="#666" size={20} />

              <TextInput
                placeholder="Email"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                style={{
                  flex: 1,
                  padding: 12,
                }}
              />
            </View>

            {/* SENHA */}
            <Text style={{ color: "#4A5F82", fontWeight: "700", fontSize: 14, marginBottom: 6, marginLeft: 4 }}>Senha</Text>
            <PasswordField
              placeholder="Senha"
              value={password}
              onChangeText={setPassword}
            />

            {/* BOTÃO */}
            <Button
              title={loading ? "Entrando..." : "Entrar"}
              onPress={handleLogin}
              style={{ marginTop: 20, width: "100%"}}
            />

            {loading && <ActivityIndicator />}

            {/* IR PARA CADASTRO */}
            <Text
              onPress={() => router.push("/Register")}
              accessibilityRole="link"
              style={{ textAlign: "center", fontSize: 14, color: "#4A5F82" }}
            >
              Não tem uma conta?{" "}
              <Text style={{ fontWeight: "700", color: Themes.colors.primary }}>Cadastre-se</Text>
            </Text>

            <Text
              style={{
                textAlign: "center",
                color: "#4A5F82",
              }}
            >
              Esqueci minha senha
            </Text>
          </FadeInView>
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
}