import {
  ImageSourcePropType,
  StyleSheet,
  Text,
  View,
  Image,
} from "react-native";
import React from "react";
type Props = {
  quantidade: number;
  imagem: ImageSourcePropType;
};
const Recompensa = ({ imagem, quantidade }: Props) => {
  return (
    <View style = {{left:10}}>
      <View style={styles.container}>
        <View style={styles.btn}>
          <Image source={imagem} style={styles.estrela} />
          <Text style={styles.text}>{quantidade}</Text>
        </View>
      </View>
    </View>
  );
};

export default Recompensa;

const styles = StyleSheet.create({
  container: {
    width: 60,
    height: 60,
    borderRadius: 60,
    backgroundColor: "#A9DBFF",
    position: "relative",
    top: 30,
  },
  text: {
    fontFamily: "Poppins_700Bold",
    color: "#1F5F94",
    fontSize: 24,
    lineHeight: 28,
    includeFontPadding: false,
  },

  estrela: {
    width: 22,
    height: 22,
    resizeMode: "contain",
  },

  btn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
    width: 60,
    height: 60,
    backgroundColor: "#E1F2FF",
    borderRadius: 60,
    position: "absolute",
    top: -5,
  },
});
