import React from "react";
import {
  Image,
  ImageSourcePropType,
  Pressable,
  StyleProp,
  StyleSheet,
  ViewStyle,
} from "react-native";

type Props = {
  source: ImageSourcePropType;
  tamanho?: number;
  // Exibe a arte completa, sem círculo, borda ou recorte.
  semCirculo?: boolean;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
};

export default function CapyBusto({
  source,
  tamanho = 150,
  semCirculo = false,
  style,
  onPress,
}: Props) {
  const imagem = tamanho * 1.6;

  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      style={[
        styles.circulo,
        semCirculo && styles.semCirculo,
        { width: tamanho, height: tamanho, borderRadius: semCirculo ? 0 : tamanho / 2 },
        style,
      ]}
    >
      <Image
        source={source}
        resizeMode="contain"
        style={
          semCirculo
            ? styles.imagemCompleta
            : {
                position: "absolute",
                width: imagem,
                height: imagem,
                left: (tamanho - imagem) / 2,
                top: -imagem * 0.04,
              }
        }
        accessibilityIgnoresInvertColors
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
    overflow: "visible",
  },
  imagemCompleta: {
    width: "100%",
    height: "100%",
  },
});
