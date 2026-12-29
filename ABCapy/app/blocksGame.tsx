import React, { useState } from "react";
import { View, Text, Pressable, ImageBackground, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

import Header from "@/src/components/Header/Header";
import { useTalkBack } from "@/src/context/TalkBackContext";
import wallpaper2 from "../src/assets/images/gameImages/wallpaper2.png";

type Cor = "azul" | "amarelo" | "verde" | "vermelho";

// Paleta e degradês inspirados no onboarding LEGO (faces, topo escuro e base)
const CORES: Record<
  Cor,
  { nome: string; topo: string; face: [string, string, string]; base: string; pino: [string, string] }
> = {
  azul: {
    nome: "Azul",
    topo: "#38bdf8",
    face: ["#0ea5e9", "#0284c7", "#0369a1"],
    base: "#075985",
    pino: ["#7dd3fc", "#0369a1"],
  },
  amarelo: {
    nome: "Amarelo",
    topo: "#fde047",
    face: ["#facc15", "#eab308", "#ca8a04"],
    base: "#a16207",
    pino: ["#fef08a", "#ca8a04"],
  },
  verde: {
    nome: "Verde",
    topo: "#5eead4",
    face: ["#14b8a6", "#0d9488", "#0f766e"],
    base: "#115e59",
    pino: ["#99f6e4", "#0f766e"],
  },
  vermelho: {
    nome: "Vermelho",
    topo: "#fca5a5",
    face: ["#ef4444", "#dc2626", "#b91c1c"],
    base: "#7f1d1d",
    pino: ["#fecaca", "#b91c1c"],
  },
};

const PALETA: Cor[] = ["azul", "amarelo", "verde", "vermelho"];
const MAX_BLOCOS = 8;
const LARGURA_BLOCO = 150;

const Pino = ({ cores, largura, altura }: { cores: [string, string]; largura: number; altura: number }) => (
  <View style={[styles.pinoSombra, { width: largura, height: altura }]}>
    <LinearGradient
      colors={cores}
      start={{ x: 0.2, y: 0 }}
      end={{ x: 0.8, y: 1 }}
      style={[styles.pino, { width: largura, height: altura, borderRadius: altura }]}
    />
  </View>
);

const Bloquinho = ({
  cor,
  onPress,
  pequeno = false,
  pinos = true,
}: {
  cor: Cor;
  onPress?: () => void;
  pequeno?: boolean;
  pinos?: boolean;
}) => {
  const c = CORES[cor];
  const largura = pequeno ? 64 : LARGURA_BLOCO;
  const alturaFace = pequeno ? 26 : 40;
  const alturaTopo = pequeno ? 4 : 8;
  const alturaBase = pequeno ? 6 : 10;
  const tamanhoPino = pequeno ? 12 : 18;
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      accessibilityRole="button"
      accessibilityLabel={onPress ? `Bloco ${c.nome}` : undefined}
      style={({ pressed }) => [{ opacity: pressed && onPress ? 0.85 : 1 }]}
    >
      {pinos && (
        <View style={[styles.studs, { width: largura }]}>
          {[0, 1, 2].map((i) => (
            <Pino key={i} cores={c.pino} largura={tamanhoPino} altura={tamanhoPino / 2} />
          ))}
        </View>
      )}
      <View style={[styles.corpo, { width: largura }]}>
        <View style={{ height: alturaTopo, backgroundColor: c.topo, borderTopLeftRadius: 6, borderTopRightRadius: 6 }} />
        <LinearGradient
          colors={c.face}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          style={{ height: alturaFace }}
        />
        <View style={{ height: alturaBase, backgroundColor: c.base, borderBottomLeftRadius: 6, borderBottomRightRadius: 6 }} />
      </View>
    </Pressable>
  );
};

const BlocksGame = () => {
  const { speak } = useTalkBack();
  const [torre, setTorre] = useState<Cor[]>([]);

  const adicionar = (cor: Cor) => {
    if (torre.length >= MAX_BLOCOS) {
      speak("A torre está cheia. Toque no bloco de cima para tirar.");
      return;
    }
    setTorre((t) => [...t, cor]);
    speak(`Bloco ${CORES[cor].nome} colocado`);
  };

  const remover = () => {
    if (torre.length === 0) return;
    const cor = torre[torre.length - 1];
    setTorre((t) => t.slice(0, -1));
    speak(`Bloco ${CORES[cor].nome} tirado`);
  };

  const limpar = () => {
    setTorre([]);
    speak("Torre limpa");
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ImageBackground source={wallpaper2} style={styles.container} resizeMode="cover">
        <Header
          title="Monte a Torre"
          icon="arrow-back"
          onPress={() => router.push("/gamePages")}
          headerStyle={{ backgroundColor: "#A8DAFF" }}
          buttonStyle={{ backgroundColor: "#69B9F7" }}
        />

        <Text style={styles.instrucao}>Toque em um bloco para colocar na torre</Text>

        <View style={styles.area}>
          {torre.length === 0 ? (
            <Text style={styles.vazio}>Sua torre está vazia</Text>
          ) : (
            <Pressable onPress={remover} accessibilityRole="button" accessibilityLabel="Tirar o bloco de cima" style={styles.torre}>
              {/* O último bloco colocado fica no topo; só ele mostra os pinos */}
              {[...torre].reverse().map((cor, i) => (
                <Bloquinho key={`${torre.length - i}-${cor}`} cor={cor} pinos={i === 0} />
              ))}
            </Pressable>
          )}
          <Text style={styles.contador}>{torre.length} / {MAX_BLOCOS} blocos</Text>
        </View>

        <View style={styles.paleta}>
          {PALETA.map((cor) => (
            <View key={cor} style={styles.itemPaleta}>
              <Bloquinho cor={cor} pequeno onPress={() => adicionar(cor)} />
            </View>
          ))}
        </View>

        <View style={styles.acoes}>
          <Pressable onPress={remover} style={styles.botaoAcao} accessibilityRole="button" accessibilityLabel="Tirar último bloco">
            <Ionicons name="arrow-undo" size={22} color="#32538D" />
            <Text style={styles.textoAcao}>Desfazer</Text>
          </Pressable>
          <Pressable onPress={limpar} style={styles.botaoAcao} accessibilityRole="button" accessibilityLabel="Limpar a torre">
            <Ionicons name="trash-outline" size={22} color="#32538D" />
            <Text style={styles.textoAcao}>Limpar</Text>
          </Pressable>
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
};

export default BlocksGame;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#D7ECFB" },
  instrucao: {
    textAlign: "center",
    marginTop: 12,
    fontFamily: "Poppins_600SemiBold",
    fontSize: 16,
    color: "#32538D",
  },
  area: { flex: 1, alignItems: "center", justifyContent: "flex-end", paddingBottom: 12 },
  torre: { alignItems: "center", justifyContent: "flex-end" },
  vazio: { fontFamily: "Poppins_500Medium", fontSize: 15, color: "#4A5F82", marginBottom: 80 },
  contador: { marginTop: 10, fontFamily: "Poppins_500Medium", fontSize: 14, color: "#4A5F82" },
  studs: { flexDirection: "row", justifyContent: "space-around", paddingHorizontal: 8, marginBottom: -2 },
  pinoSombra: {
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
    elevation: 2,
  },
  pino: { borderWidth: 1, borderColor: "rgba(255,255,255,0.4)" },
  corpo: {
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  paleta: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "flex-end",
    paddingHorizontal: 12,
    paddingVertical: 16,
    backgroundColor: "rgba(255,255,255,0.7)",
    borderRadius: 18,
    marginHorizontal: 16,
  },
  itemPaleta: { alignItems: "center" },
  acoes: { flexDirection: "row", justifyContent: "center", gap: 16, marginBottom: 24 },
  botaoAcao: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#FFF",
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: "#93CCF7",
  },
  textoAcao: { fontFamily: "Poppins_600SemiBold", fontSize: 15, color: "#32538D" },
});
