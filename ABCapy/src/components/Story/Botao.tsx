import {
  Pressable,
  StyleSheet,
  View,
  Image,
  ImageSourcePropType,
} from "react-native";
import React from "react";
import { router } from "expo-router";

type Props = {
  image: ImageSourcePropType;
  onPress: () => void;
  bloqueado?: boolean;
};

const Botao = ({ image, onPress, bloqueado = false }: Props) => {
  return (
    <View style={styles.container}>
      <Pressable
        style={[styles.btn, bloqueado && styles.btnBloqueado]}
        onPress={onPress}
      >
        <Image
          source={image}
          style={[styles.image, bloqueado && styles.imageBloqueada]}
        />
      </Pressable>
    </View>
  );
};

export default Botao;

const styles = StyleSheet.create({
  btn: {
    width: 110,
    height: 110,
    backgroundColor: "#59ADED",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 70,
    elevation: 8,
    position: "absolute",
    top:-10
  },

  btnBloqueado: {
    backgroundColor: "#AFC3D1",
    borderWidth: 4,
    borderColor: "#8FA6B6",
  },

  imageBloqueada: {
    opacity: 0.55,
  },

  image: {
    width: 80,
    height: 80,
    resizeMode: "contain",
  },
  container: {
    backgroundColor: "#297AB8",
    borderRadius: 70,
    width: 110,
    height: 110,
    position: "relative",
  },
});
