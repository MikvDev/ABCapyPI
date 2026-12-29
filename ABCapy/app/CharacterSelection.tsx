import { Button } from "@/src/components/ui/button";
import { router } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Image,
  ImageSourcePropType,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ArrowLeft, Hand } from "lucide-react-native";

type CapyKey = "aventureira" | "sabida";

const PERSONAGENS: {
  key: CapyKey;
  nome: string;
  imagem: ImageSourcePropType;
}[] = [
  {
    key: "aventureira",
    nome: "Capivara aventureira",
    imagem: require("../src/assets/charactersImages/AdventureCapy.png"),
  },
  {
    key: "sabida",
    nome: "Capivara sabida",
    imagem: require("../src/assets/charactersImages/StudentCapy.png"),
  },
];

const COR_SELECIONADA = "#2575B7";
const COR_PADRAO = "#93CCF7";

// Mão com movimento de toque, mostrada só até a criança tocar pela primeira vez
function DicaToque() {
  const movimento = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animacao = Animated.loop(
      Animated.sequence([
        Animated.timing(movimento, { toValue: -8, duration: 500, useNativeDriver: true }),
        Animated.timing(movimento, { toValue: 0, duration: 500, useNativeDriver: true }),
      ])
    );
    animacao.start();
    return () => animacao.stop();
  }, [movimento]);

  return (
    <Animated.View
      pointerEvents="none"
      style={[styles.dica, { transform: [{ translateY: movimento }] }]}
    >
      <Hand color="#2575B7" size={32} fill="#FFF" />
    </Animated.View>
  );
}

export default function CharacterSelection() {
  const [personagem, setPersonagem] = useState<CapyKey>("sabida");
  const [mostrarDica, setMostrarDica] = useState(true);

  const escolher = (key: CapyKey) => {
    setPersonagem(key);
    setMostrarDica(false);
  };

  const selecionado = PERSONAGENS.find((p) => p.key === personagem) ?? PERSONAGENS[1];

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

      <Text style={styles.titulo}>Escolha seu Personagem</Text>

      <View style={styles.linha}>
        {PERSONAGENS.map((p) => {
          const ativo = p.key === personagem;
          return (
            <TouchableOpacity
              key={p.key}
              onPress={() => escolher(p.key)}
              accessibilityRole="button"
              accessibilityState={{ selected: ativo }}
              accessibilityLabel={p.nome}
              style={{ opacity: ativo ? 1 : 0.6 }}
            >
              <View
                style={[
                  styles.circuloOpcao,
                  { borderColor: ativo ? COR_SELECIONADA : COR_PADRAO },
                ]}
              >
                <Image source={p.imagem} style={styles.imagemPersonagem} />
              </View>

              {mostrarDica && p.key !== personagem && <DicaToque />}

              <Text style={[styles.nomePersonagem, ativo && styles.nomeSelecionado]}>
                {p.nome}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <Text style={styles.titulo}>Seu personagem</Text>

      <View style={styles.circuloCentral}>
        <Image source={selecionado.imagem} style={styles.imagemPersonagemCentral} />
      </View>

      <View style={styles.acoes}>
        <Button
          title="Continuar"
          onPress={() =>
            router.push({
              pathname: "/ChildName",
              params: { personagem },
            })
          }
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: "center",
    backgroundColor: "#E2F2FD",
    flex: 1,
    gap: 16,
  },
  botaoVoltar: {
    position: "absolute",
    top: 10,
    left: 15,
    padding: 8,
    zIndex: 1,
  },
  titulo: {
    fontSize: 18,
    marginVertical: 15,
    fontWeight: "600",
    color: "#000",
  },
  linha: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
  },
  circuloOpcao: {
    width: 148,
    height: 145,
    justifyContent: "flex-end",
    alignItems: "center",
    borderRadius: 75,
    backgroundColor: "#FFF",
    overflow: "hidden",
    borderWidth: 10,
  },
  dica: {
    position: "absolute",
    right: 4,
    top: 90,
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#FFF",
    alignItems: "center",
    justifyContent: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  nomePersonagem: {
    textAlign: "center",
    marginTop: 5,
    fontWeight: "500",
  },
  nomeSelecionado: {
    fontWeight: "700",
    color: COR_SELECIONADA,
  },
  imagemPersonagem: {
    width: "90%",
    height: "90%",
    resizeMode: "contain",
  },
  circuloCentral: {
    width: 120,
    height: 120,
    borderRadius: 60,
    overflow: "hidden",
    justifyContent: "flex-end",
    backgroundColor: "#FFF",
    alignItems: "center",
    borderWidth: 6,
    borderColor: COR_SELECIONADA,
  },
  imagemPersonagemCentral: {
    width: "80%",
    height: "80%",
    resizeMode: "contain",
  },
  acoes: {
    marginTop: 20,
  },
});
