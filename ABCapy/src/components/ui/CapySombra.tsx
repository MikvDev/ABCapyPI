import React from "react";
import { Image, ImageSourcePropType, StyleProp, StyleSheet, View, ViewStyle } from "react-native";

type Props = {
  source: ImageSourcePropType;
  style?: StyleProp<ViewStyle>;
};

// Capivara sem moldura, com uma sombra suave embaixo dos pés
export default function CapySombra({ source, style }: Props) {
  return (
    <View style={[styles.container, style]}>
      <Image source={source} style={styles.imagem} resizeMode="contain" />
      <View style={styles.sombra} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: "center", justifyContent: "flex-end" },
  imagem: { width: "100%", height: "88%" },
  sombra: {
    position: "absolute",
    bottom: 0,
    width: "55%",
    height: "12%",
    borderRadius: 999,
    backgroundColor: "rgba(20, 40, 70, 0.22)",
  },
});
