import { Button } from "@/src/components/ui/button";
import CapySombra from "@/src/components/ui/CapySombra";
import { router } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  FlatList,
  Image,
  ImageSourcePropType,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ArrowLeft } from "lucide-react-native";

type CapyKey = "aventureira" | "sabida";

const PERSONAGENS: {
  key: CapyKey;
  nome: string;
  frase: string;
  imagem: ImageSourcePropType;
}[] = [
  {
    key: "aventureira",
    nome: "Capivara aventureira",
    frase: "Pronta para explorar o mundo!",
    imagem: require("../src/assets/charactersImages/AdventureCapy.png"),
  },
  {
    key: "sabida",
    nome: "Capivara sabida",
    frase: "Adora aprender letrinhas e números!",
    imagem: require("../src/assets/charactersImages/StudentCapy.png"),
  },
];

const COR_TITULO = "#32538D";
const COR_SELECIONADA = "#2575B7";
const COR_PADRAO = "#93CCF7";
const INDICE_INICIAL = 1; // capivara sabida

// Mão que balança para os lados, indicando que dá para arrastar
function DicaArrastar() {
  const movimento = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animacao = Animated.loop(
      Animated.sequence([
        Animated.timing(movimento, { toValue: -18, duration: 600, useNativeDriver: true }),
        Animated.timing(movimento, { toValue: 18, duration: 1200, useNativeDriver: true }),
        Animated.timing(movimento, { toValue: 0, duration: 600, useNativeDriver: true }),
      ])
    );
    animacao.start();
    return () => animacao.stop();
  }, [movimento]);

  return (
    <Animated.View pointerEvents="none" style={[styles.dica, { transform: [{ translateX: movimento }] }]}>
      <Image source={require("../src/assets/images/hand-tap.png")} style={styles.imagemMao} />
    </Animated.View>
  );
}

export default function CharacterSelection() {
  const { width } = useWindowDimensions();
  const listaRef = useRef<FlatList<(typeof PERSONAGENS)[number]>>(null);
  const [indice, setIndice] = useState(INDICE_INICIAL);
  const [mostrarDica, setMostrarDica] = useState(true);

  useEffect(() => {
    listaRef.current?.scrollToIndex({ index: INDICE_INICIAL, animated: false });
  }, []);

  // Atualiza a escolha enquanto a lista rola (funciona com toque e com roda do mouse na web)
  const aoRolar = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const novo = Math.round(e.nativeEvent.contentOffset.x / width);
    setIndice((atual) => (atual === novo ? atual : novo));
    if (novo !== INDICE_INICIAL) setMostrarDica(false);
  };

  const aoComecarArrastar = () => setMostrarDica(false);

  const personagem = PERSONAGENS[indice] ?? PERSONAGENS[INDICE_INICIAL];

  return (
    <SafeAreaView style={styles.container}>
      <Pressable
        onPress={() => (router.canGoBack() ? router.back() : router.replace("/"))}
        accessibilityRole="button"
        accessibilityLabel="Voltar"
        style={styles.botaoVoltar}
      >
        <ArrowLeft color="#333" size={26} />
      </Pressable>

      <Text style={styles.titulo}>Escolha seu personagem</Text>

      <View style={{ width, height: 330 }}>
        <FlatList
          ref={listaRef}
          data={PERSONAGENS}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.key}
          getItemLayout={(_, i) => ({ length: width, offset: width * i, index: i })}
          onScroll={aoRolar}
          onScrollBeginDrag={aoComecarArrastar}
          scrollEventThrottle={16}
          renderItem={({ item }) => (
            <View style={[styles.cartao, { width }]}>
              <CapySombra source={item.imagem} style={styles.capyCarrossel} />
              <Text style={styles.nomePersonagem}>{item.nome}</Text>
              <Text style={styles.frase}>{item.frase}</Text>
            </View>
          )}
        />

      </View>

      <View style={styles.indicadores}>
        {PERSONAGENS.map((p, i) => (
          <View
            key={p.key}
            style={[
              styles.bolinha,
              i === indice ? styles.bolinhaAtiva : { backgroundColor: COR_PADRAO },
            ]}
          />
        ))}
      </View>

      <View style={styles.faixaDica}>
        {mostrarDica && <DicaArrastar />}
      </View>

      <View style={styles.acoes}>
        <Button
          title="Continuar"
          onPress={() =>
            router.push({
              pathname: "/ChildName",
              params: { personagem: personagem.key },
            })
          }
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E2F2FD",
    alignItems: "center",
    paddingTop: 20,
  },
  botaoVoltar: {
    position: "absolute",
    top: 10,
    left: 15,
    padding: 8,
    zIndex: 1,
  },
  titulo: {
    fontSize: 22,
    fontWeight: "800",
    color: COR_TITULO,
    marginTop: 40,
    marginBottom: 10,
  },
  cartao: {
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 30,
  },
  capyCarrossel: {
    width: 220,
    height: 240,
  },
  circulo: {
    width: 220,
    height: 220,
    borderRadius: 110,
    borderWidth: 10,
    backgroundColor: "#FFF",
    overflow: "hidden",
    justifyContent: "flex-end",
    alignItems: "center",
  },
  imagemPersonagem: {
    width: "85%",
    height: "85%",
    resizeMode: "contain",
  },
  nomePersonagem: {
    marginTop: 20,
    fontSize: 22,
    fontWeight: "800",
    color: COR_TITULO,
    textAlign: "center",
  },
  frase: {
    marginTop: 6,
    fontSize: 15,
    color: "#4A5F82",
    textAlign: "center",
  },
  faixaDica: {
    height: 56,
    marginTop: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  dica: {
    width: 56,
    height: 56,
    alignItems: "center",
    justifyContent: "center",
  },
  imagemMao: {
    width: 48,
    height: 56,
    resizeMode: "contain",
  },
  indicadores: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 4,
  },
  bolinha: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  bolinhaAtiva: {
    width: 26,
    backgroundColor: COR_SELECIONADA,
  },
  acoes: {
    marginTop: "auto",
    marginBottom: 24,
  },
});
