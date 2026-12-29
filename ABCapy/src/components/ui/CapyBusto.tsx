import React from "react";
import { Image, ImageSourcePropType, Pressable, StyleProp, StyleSheet, ViewStyle } from "react-native";

type Props = {
  source: ImageSourcePropType;
  tamanho?: number;
  // Sem círculo: só recorta a metade de cima, sem borda nem fundo
  semCirculo?: boolean;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
};

// Capivara dentro de um círculo, mostrando só a metade de cima do corpo
export default function CapyBusto({ source, tamanho = 150, semCirculo = false, style, onPress }: Props) {
  const imagem = tamanho * 1.6;
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      style={[
        styles.circulo,
        semCirculo && styles.semCirculo,
        { width: tamanho, height: tamanho, borderRadius: tamanho / 2 },
        style,
      ]}
    >
      <Image
        source={source}
        resizeMode="contain"
        style={{ position: "absolute", width: imagem, height: imagem, left: (tamanho - imagem) / 2, top: -imagem * 0.04 }}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  circulo: {
    borderWidth: 6,
    borderColor: "#93CCF7",
    backgroundColor: "#FFF",
    overflow: "hidden",
  },
  semCirculo: {
    borderWidth: 0,
    backgroundColor: "transparent",
  },
});
