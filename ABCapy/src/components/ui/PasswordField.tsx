import React, { useState } from "react";
import { Pressable, TextInput, View } from "react-native";
import { Eye, EyeOff, Lock } from "lucide-react-native";

type PasswordFieldProps = {
  value: string;
  placeholder: string;
  onChangeText: (text: string) => void;
  onBlur?: () => void;
};

// Campo de senha com ícone de cadeado e botão para mostrar/ocultar o texto
export function PasswordField({ value, placeholder, onChangeText, onBlur }: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);

  return (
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
      <Lock color="#666" size={20} />
      <TextInput
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        onBlur={onBlur}
        secureTextEntry={!visible}
        autoCapitalize="none"
        style={{ flex: 1, padding: 12 }}
      />
      <Pressable
        onPress={() => setVisible((v) => !v)}
        hitSlop={10}
        accessibilityRole="button"
        accessibilityLabel={visible ? "Ocultar senha" : "Mostrar senha"}
      >
        {visible ? <EyeOff color="#666" size={20} /> : <Eye color="#666" size={20} />}
      </Pressable>
    </View>
  );
}
