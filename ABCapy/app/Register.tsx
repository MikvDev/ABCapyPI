import React from "react";
import {
  ImageBackground,
  View,
  Image,
  TextInput,
  Text,
  Alert,
  ActivityIndicator,
  Pressable,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ArrowLeft, User, Mail } from "lucide-react-native";
import { router } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/src/components/ui/button";
import { PasswordField } from "@/src/components/ui/PasswordField";
import { Themes } from "@/src/global";
import { FadeInView } from "@/src/components/ui/FadeInView";
import api from "@/src/utils/api";
import logoImage from "../src/assets/images/small-logo.png";
import BackgroundImage from "../src/assets/images/bg-login.png";


import { registerSchema, RegisterFormData } from "@/src/schemas/registerSchema";

export default function Register() {
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      nameUser: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const handleRegister = async (data: RegisterFormData) => {
    try {
      const response = await api.post("/users", {
        nameUser: data.nameUser,
        email: data.email,
        password: data.password,
      });

      const token = response.data.token;

      if (!token) {
        throw new Error("Token não recebido.");
      }

      await AsyncStorage.setItem("@ABCapy:token", token);

      router.replace("/CharacterSelection");
    } catch (error: any) {
      console.error(
        "Erro no cadastro:",
        error.response?.data || error.message
      );

      Alert.alert(
        "Erro",
        error.response?.data?.message ||
          "Não foi possível realizar o cadastro."
      );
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
            paddingHorizontal: 30,
          }}
        >
          <FadeInView style={{ alignItems: "center" }}>
            <Image
              source={logoImage}
              style={{
                width: 72,
                height: 72,
              }}
            />

            <Text
              style={{
                fontSize: 24,
                fontFamily: "Fredoka_700Bold",
                textAlign: "center",
                color: "#32538D",
                marginTop: 50,
              }}
            >
              CADASTRO
            </Text>

            <Text
              style={{
                textAlign: "center",
                fontSize: 12,
                fontWeight: "800",
                color: "#4A5F82",
              }}
            >
              Junte-se à aventura com a Capy
            </Text>
          </FadeInView>

        
          <FadeInView
            delay={200}
            style={{
              flexDirection: "column",
              gap: 16,
              marginTop: 30,
              width: "100%",
            }}
          >
            {/* Nome do Responsável */}
            <View>
              <Text style={{ color: "#4A5F82", fontWeight: "700", fontSize: 14, marginBottom: 6, marginLeft: 4 }}>Nome do responsável</Text>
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
                <User color="#666" size={20} />
                <Controller
                  control={control}
                  name="nameUser"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <TextInput
                      placeholder="Nome do responsável"
                      value={value}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      style={{ flex: 1, padding: 12 }}
                    />
                  )}
                />
              </View>
              {errors.nameUser && (
                <Text style={{ color: "#E74C3C", fontSize: 12, marginTop: 4, marginLeft: 4 }}>
                  {errors.nameUser.message}
                </Text>
              )}
            </View>

            {/* E-mail */}
            <View>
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
                <Controller
                  control={control}
                  name="email"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <TextInput
                      placeholder="Email"
                      value={value}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      keyboardType="email-address"
                      autoCapitalize="none"
                      style={{ flex: 1, padding: 12 }}
                    />
                  )}
                />
              </View>
              {errors.email && (
                <Text style={{ color: "#E74C3C", fontSize: 12, marginTop: 4, marginLeft: 4 }}>
                  {errors.email.message}
                </Text>
              )}
            </View>

            {/* Senha */}
            <View>
              <Text style={{ color: "#4A5F82", fontWeight: "700", fontSize: 14, marginBottom: 6, marginLeft: 4 }}>Senha</Text>
              <Controller
                control={control}
                name="password"
                render={({ field: { onChange, onBlur, value } }) => (
                  <PasswordField
                    placeholder="Senha"
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                  />
                )}
              />
              <Text style={{ color: "#4A5F82", fontSize: 12, marginTop: 4, marginLeft: 4 }}>
                Mínimo de 6 caracteres, com 1 letra maiúscula e 1 caractere especial
              </Text>
              {errors.password && (
                <Text style={{ color: "#E74C3C", fontSize: 12, marginTop: 4, marginLeft: 4 }}>
                  {errors.password.message}
                </Text>
              )}
            </View>

            {/* Confirmar Senha */}
            <View>
              <Text style={{ color: "#4A5F82", fontWeight: "700", fontSize: 14, marginBottom: 6, marginLeft: 4 }}>Confirmar senha</Text>
              <Controller
                control={control}
                name="confirmPassword"
                render={({ field: { onChange, onBlur, value } }) => (
                  <PasswordField
                    placeholder="Confirmar senha"
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                  />
                )}
              />
              {errors.confirmPassword && (
                <Text style={{ color: "#E74C3C", fontSize: 12, marginTop: 4, marginLeft: 4 }}>
                  {errors.confirmPassword.message}
                </Text>
              )}
            </View>

            <Button
              title={isSubmitting ? "Cadastrando..." : "Continuar"}
              onPress={handleSubmit(handleRegister)}
              disabled={isSubmitting}
              style={{ marginTop: 15, width: "100%" }}
            />

            {isSubmitting && <ActivityIndicator style={{ marginTop: 10 }} />}

            <Text
              onPress={() => router.push("/SignUpParent")}
              accessibilityRole="link"
              style={{ textAlign: "center", marginTop: 10, fontSize: 14, color: "#4A5F82" }}
            >
              Já tem uma conta?{" "}
              <Text style={{ fontWeight: "700", color: Themes.colors.primary }}>Entrar</Text>
            </Text>
          </FadeInView>
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
}