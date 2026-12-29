import React from "react";
import { Pressable, StyleProp, StyleSheet, Text, ViewStyle, TextStyle } from "react-native";
import { Themes } from "../../global";

type ButtonProps = {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
};

// Botão 3D: a borda inferior dá profundidade e o botão "afunda" ao toque
export function Button({ title, onPress, disabled, style, textStyle }: ButtonProps) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.button,
        pressed && !disabled && styles.buttonPressed,
        style,
        disabled && styles.disabledButton,
      ]}
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
    >
      <Text style={[styles.buttonText, textStyle]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: Themes.colors.primary,
    borderBottomWidth: 6,
    borderBottomColor: "#1B5A8C",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    width: 240,
    height: 52,
  },
  buttonPressed: {
    borderBottomWidth: 2,
    marginTop: 4,
  },
  disabledButton: {
    backgroundColor: "#A0AEC0",
    borderBottomColor: "#7F8DA0",
    opacity: 0.7,
  },
  buttonText: {
    color: "#fff",
    fontFamily: "Poppins_700Bold",
    textAlign: "center",
    fontSize: 18,
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
});
