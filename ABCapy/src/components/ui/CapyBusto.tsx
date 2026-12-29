import React from "react";
import { Image, ImageSourcePropType, StyleSheet, View } from "react-native";

type Props = {
  source: ImageSourcePropType;
  tamanho?: number;
};

// Capivara dentro de um círculo, mostrando só a metade de cima do corpo
export default function CapyBusto({ source, tamanho = 150 }: Props) {
  const imagem = tamanho * 1.6;
  return (
    <View style={[styles.circulo, { width: tamanho, height: tamanho, borderRadius: tamanho / 2 }]}>
      <Image
        source={source}
        resizeMode="contain"
        style={{ position: "absolute", width: imagem, height: imagem, left: (tamanho - imagem) / 2, top: -imagem * 0.04 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  circulo: {
    borderWidth: 6,
    borderColor: "#93CCF7",
    backgroundColor: "#FFF",
    overflow: "hidden",
  },
});
