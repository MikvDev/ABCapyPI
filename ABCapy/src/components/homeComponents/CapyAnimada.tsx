import React, { useEffect, useRef } from "react";
import { Animated, Pressable, StyleSheet, Text, View } from "react-native";
import { Image } from "expo-image";

type Props = {
  source: any;
  nome?: string;
  onPress: () => void;
};

// Capivara com respiração suave em repouso e um "oi" quando tocada
export default function CapyAnimada({ source, nome, onPress }: Props) {
  const respiracao = useRef(new Animated.Value(0)).current;
  const pulo = useRef(new Animated.Value(0)).current;
  const aceno = useRef(new Animated.Value(0)).current;
  const balao = useRef(new Animated.Value(0)).current;
  const animandoOi = useRef(false);

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(respiracao, { toValue: 1, duration: 1200, useNativeDriver: true }),
        Animated.timing(respiracao, { toValue: 0, duration: 1200, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [respiracao]);

  const oi = () => {
    if (animandoOi.current) return;
    animandoOi.current = true;

    const acenos = [0, 1, 2].flatMap(() => [
      Animated.timing(aceno, { toValue: 1, duration: 160, useNativeDriver: true }),
      Animated.timing(aceno, { toValue: -1, duration: 160, useNativeDriver: true }),
    ]);

    Animated.sequence([
      Animated.timing(pulo, { toValue: 1, duration: 160, useNativeDriver: true }),
      Animated.timing(pulo, { toValue: 0, duration: 220, useNativeDriver: true }),
      ...acenos,
      Animated.timing(aceno, { toValue: 0, duration: 160, useNativeDriver: true }),
    ]).start(() => {
      animandoOi.current = false;
    });

    Animated.sequence([
      Animated.timing(balao, { toValue: 1, duration: 180, useNativeDriver: true }),
      Animated.delay(1800),
      Animated.timing(balao, { toValue: 0, duration: 250, useNativeDriver: true }),
    ]).start();
  };

  const escala = respiracao.interpolate({ inputRange: [0, 1], outputRange: [1, 1.03] });
  const subir = pulo.interpolate({ inputRange: [0, 1], outputRange: [0, -18] });
  const esticar = pulo.interpolate({ inputRange: [0, 1], outputRange: [1, 1.08] });
  const girar = aceno.interpolate({ inputRange: [-1, 1], outputRange: ["-8deg", "8deg"] });

  return (
    <Pressable
      onPress={() => {
        oi();
        onPress();
      }}
      accessibilityRole="button"
      accessibilityLabel="Sua capivara"
      style={styles.container}
    >
      <Animated.View
        style={[
          styles.balao,
          {
            opacity: balao,
            transform: [{ translateY: balao.interpolate({ inputRange: [0, 1], outputRange: [8, 0] }) }],
          },
        ]}
      >
        <Text style={styles.textoBalao}>Oi{nome ? `, ${nome}` : ""}!</Text>
      </Animated.View>

      <View style={styles.sombra} />

      <Animated.View style={{ transform: [{ translateY: subir }, { scale: Animated.multiply(escala, esticar) }, { rotate: girar }] }}>
        <Image source={source} style={styles.imagem} contentFit="contain" transition={200} cachePolicy="memory-disk" />
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 150,
    height: 150,
    alignItems: "center",
    justifyContent: "center",
  },
  imagem: { width: 150, height: 150 },
  sombra: {
    position: "absolute",
    bottom: 4,
    width: 90,
    height: 14,
    borderRadius: 999,
    backgroundColor: "rgba(20, 40, 70, 0.22)",
  },
  balao: {
    position: "absolute",
    top: -26,
    zIndex: 2,
    backgroundColor: "#FFF",
    borderWidth: 2,
    borderColor: "#93CCF7",
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  textoBalao: {
    color: "#32538D",
    fontWeight: "800",
    fontSize: 15,
  },
});
