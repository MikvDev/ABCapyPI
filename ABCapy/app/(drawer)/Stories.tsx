import {
  Alert,
  Animated,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, useNavigation } from "expo-router";
import Svg, { Path } from "react-native-svg";
import { Check, Star } from "lucide-react-native";

import menu from "../../src/assets/images/homeImages/menu.png";
import grama from "../../src/assets/storiesImages/grama.png";
import handTap from "../../src/assets/images/hand-tap.png";
import a from "../../src/assets/storiesImages/a.png";
import b from "../../src/assets/storiesImages/b.png";
import c from "../../src/assets/storiesImages/c.png";
import d from "../../src/assets/storiesImages/d.png";
import e from "../../src/assets/storiesImages/e.png";
import f from "../../src/assets/storiesImages/f.png";
import g from "../../src/assets/storiesImages/g.png";

import Footer from "@/src/components/Footer/Footer";
import api from "@/src/utils/api";

type Story = {
  id: number;
  title: string;
  cover: string;
};

// Ordem da trilha: cada história libera a próxima ao ser concluída
const TRILHA = [
  { id: 2, titulo: "Hora de Acordar", imagem: a },
  { id: 3, titulo: "Escovando os Dentes", imagem: b },
  { id: 4, titulo: "Hora do Banho", imagem: c },
  { id: 5, titulo: "Hora de se Vestir", imagem: d },
  { id: 6, titulo: "Hora de Comer", imagem: e },
  { id: 7, titulo: "Indo para a Escola", imagem: f },
  { id: 8, titulo: "Aguardando os Brinquedos", imagem: g },
];

const AZUL = "#297AB8";
const AZUL_CLARO = "#59ADED";
const AZUL_ESCURO = "#1F5C8F";
const AZUL_CLARO_ESCURO = "#2F7FBF";
const CINZA_ESCURO = "#9FB8CB";
const CINZA = "#C9DDEB";
const FUNDO = "#E2F2FD";

const ESPACO_VERTICAL = 150;
const DESLOCAMENTO = 70; // quanto a trilha zigue-zagueia para os lados
const MARGEM_TOPO = 70;
const TAMANHO_NO = 96;

// Posição horizontal de cada nó em relação ao centro, alternando lados
const deslocamentoX = (i: number) => (i % 2 === 0 ? 0 : i % 4 === 1 ? -DESLOCAMENTO : DESLOCAMENTO);

const CHAVE_DICA_MAO = "@ABCapy:dicaMaoHistorias";

// Altura de cada faixa de grama (overlap de 60px para as bordas do topo se encaixarem)
const ALTURA_TILE_GRAMA = 1100;

// Mãozinha que balança apontando para a história atual
function DicaMao({ x, y }: { x: number; y: number }) {
  const movimento = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animacao = Animated.loop(
      Animated.sequence([
        Animated.timing(movimento, { toValue: -12, duration: 500, useNativeDriver: true }),
        Animated.timing(movimento, { toValue: 0, duration: 500, useNativeDriver: true }),
      ])
    );
    animacao.start();
    return () => animacao.stop();
  }, [movimento]);

  return (
    <Animated.View
      pointerEvents="none"
      style={[styles.mao, { left: x, top: y, transform: [{ translateY: movimento }] }]}
    >
      <Image source={handTap} style={styles.imagemMao} />
    </Animated.View>
  );
}

export default function Stories() {
  const navigation = useNavigation<any>();
  const { width } = useWindowDimensions();
  const [completedStories, setCompletedStories] = useState<number[]>([]);
  const [mostrarMao, setMostrarMao] = useState(false);

  useEffect(() => {
    // A mãozinha aparece só na primeira vez que o jogador abre a trilha
    AsyncStorage.getItem(CHAVE_DICA_MAO).then((visto) => {
      if (!visto) setMostrarMao(true);
    });
  }, []);

  const esconderMao = () => {
    if (!mostrarMao) return;
    setMostrarMao(false);
    AsyncStorage.setItem(CHAVE_DICA_MAO, "1");
  };

  useEffect(() => {
    async function carregar() {
      try {
        const historyResponse = await api.get("/stories/progress/me");

        if (historyResponse.data) {
          // Garante que todos os IDs concluídos sejam salvos como números
          const completed = historyResponse.data
            .filter((item: any) => item.completed === true)
            .map((item: any) => Number(item.story.id));

          setCompletedStories(completed);
        }
      } catch (e) {
        console.error("Erro ao carregar histórias:", e);
      }
    }

    carregar();
  }, []);

  const centroX = width / 2;
  const alturaTrilha = MARGEM_TOPO * 2 + TRILHA.length * ESPACO_VERTICAL;

  // Coordenadas do centro de cada nó na trilha
  const pontos = useMemo(
    () =>
      TRILHA.map((_, i) => ({
        x: centroX + deslocamentoX(i),
        y: MARGEM_TOPO + i * ESPACO_VERTICAL + TAMANHO_NO / 2,
      })),
    [centroX]
  );

  // Curva suave passando pelo centro de cada nó
  const caminho = pontos
    .map((p, i) => {
      if (i === 0) return `M ${p.x} ${p.y}`;
      const anterior = pontos[i - 1];
      const meio = (anterior.y + p.y) / 2;
      return `C ${anterior.x} ${meio}, ${p.x} ${meio}, ${p.x} ${p.y}`;
    })
    .join(" ");

  const historiaConcluida = (id: number) => completedStories.includes(id);

  // Uma história fica liberada se for a primeira ou se a anterior foi concluída
  const historiaLiberada = (id: number) => {
    const index = TRILHA.findIndex((h) => h.id === id);
    if (index === -1) return false;
    if (index === 0) return true;
    return historiaConcluida(TRILHA[index - 1].id);
  };

  const abrirHistoria = (id: number) => {
    esconderMao();
    if (!historiaLiberada(id)) {
      Alert.alert(
        "História bloqueada 🔒",
        "Complete a história anterior para desbloquear esta!"
      );
      return;
    }

    router.push({
      pathname: "/StoryPage",
      params: { storyId: id.toString() },
    });
  };

  const openMenu = () => {
    navigation.dispatch({ type: "OPEN_DRAWER" });
  };

  const idAtual = TRILHA.find((h) => historiaLiberada(h.id) && !historiaConcluida(h.id))?.id;

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.topo}>
        <Pressable onPress={openMenu} style={styles.botaoMenu} accessibilityLabel="Abrir menu">
          <Image source={menu} style={styles.menuIcon} />
        </Pressable>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
        onScrollBeginDrag={esconderMao}
      >
        {/* Fundo de grama: faixas do mesmo tile, sobrepostas para as bordas arredondadas se encaixarem */}
        {Array.from({ length: Math.ceil(alturaTrilha / ALTURA_TILE_GRAMA) + 1 }).map((_, i) => (
          <Image
            key={i}
            source={grama}
            style={[styles.gramaTile, { top: i * ALTURA_TILE_GRAMA }]}
          />
        ))}

        <View style={{ height: alturaTrilha, width: "100%" }}>
          <Text style={styles.tituloTrilha}>Se aventure por essas histórias</Text>

          <Svg width={width} height={alturaTrilha} style={StyleSheet.absoluteFill}>
            <Path d={caminho} stroke={CINZA} strokeWidth={14} fill="none" strokeLinecap="round" />
          </Svg>

          {TRILHA.map((historia, i) => {
            const concluida = historiaConcluida(historia.id);
            const atual = historia.id === idAtual;
            const bloqueada = !concluida && !atual;
            const p = pontos[i];

            return (
              <View
                key={historia.id}
                style={[
                  styles.noContainer,
                  { left: p.x - TAMANHO_NO / 2, top: p.y - TAMANHO_NO / 2 },
                ]}
              >
                <Pressable
                  onPress={() => abrirHistoria(historia.id)}
                  accessibilityRole="button"
                  accessibilityLabel={`${historia.titulo}${concluida ? ", concluída" : bloqueada ? ", bloqueada" : ""}`}
                  style={({ pressed }) => [
                    styles.no,
                    {
                      backgroundColor: concluida ? AZUL : atual ? AZUL_CLARO : CINZA,
                      borderBottomColor: concluida ? AZUL_ESCURO : atual ? AZUL_CLARO_ESCURO : CINZA_ESCURO,
                      borderBottomWidth: pressed ? 4 : 10,
                      transform: [{ translateY: pressed ? 6 : 0 }],
                    },
                  ]}
                >
                  <Image source={historia.imagem} style={[styles.capa, bloqueada && { opacity: 0.45 }]} />

                  {concluida && (
                    <View style={styles.selo}>
                      <Check color="#FFF" size={16} strokeWidth={3} />
                    </View>
                  )}
                </Pressable>

                <View style={styles.estrelas}>
                  {[0, 1, 2].map((k) => (
                    <Star
                      key={k}
                      size={20}
                      strokeWidth={2.5}
                      color={concluida ? "#E0A800" : "#9FB8CB"}
                      fill={concluida ? "#FFC83D" : "transparent"}
                    />
                  ))}
                </View>

                <Text style={[styles.nomeNo, bloqueada && styles.nomeBloqueado]} numberOfLines={1}>
                  {historia.titulo}
                </Text>
              </View>
            );
          })}

          {mostrarMao && idAtual !== undefined && (() => {
            const idx = TRILHA.findIndex((h) => h.id === idAtual);
            const p = pontos[idx];
            return <DicaMao x={p.x + 34} y={p.y + 10} />;
          })()}
        </View>
      </ScrollView>

      <Footer />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: FUNDO,
  },
  topo: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: CINZA,
    backgroundColor: "#FFF",
  },
  botaoMenu: {
    padding: 8,
  },
  menuIcon: {
    width: 31,
    height: 31,
    resizeMode: "contain",
  },
  tituloTrilha: {
    position: "absolute",
    top: 24,
    left: 0,
    right: 0,
    color: "#FFF",
    fontFamily: "Fredoka_700Bold",
    fontSize: 20,
    textAlign: "center",
    textShadowColor: "rgba(20, 60, 20, 0.45)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  noContainer: {
    position: "absolute",
    width: 150,
    alignItems: "center",
    marginLeft: -27,
  },
  no: {
    width: TAMANHO_NO,
    height: TAMANHO_NO,
    borderRadius: TAMANHO_NO / 2,
    borderWidth: 5,
    borderColor: "#FFF",
    alignItems: "center",
    justifyContent: "center",
    elevation: 6,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 3 },
  },
  capa: {
    width: 70,
    height: 70,
    resizeMode: "contain",
  },
  selo: {
    position: "absolute",
    right: -2,
    bottom: -2,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#2E9E4F",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#FFF",
  },
  gramaTile: {
    position: "absolute",
    left: 0,
    width: "100%",
    aspectRatio: 399 / 1164,
  },
  mao: {
    position: "absolute",
    width: 48,
    height: 56,
  },
  imagemMao: {
    width: 48,
    height: 56,
    resizeMode: "contain",
  },
  nomeNo: {
    marginTop: 8,
    color: "#FFF",
    fontWeight: "700",
    fontSize: 13,
    textAlign: "center",
    textShadowColor: "rgba(20, 60, 20, 0.5)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  nomeBloqueado: {
    color: "#D6E6D0",
  },
  estrelas: {
    flexDirection: "row",
    gap: 4,
    marginTop: 4,
  },
});
