import {
  View,
  Text,
  Pressable,
  FlatList,
  ImageBackground,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { SafeAreaView } from "react-native-safe-area-context";

import React, { useEffect, useState } from "react";

import wallpaper2 from "../src/assets/images/gameImages/wallpaper2.png";

import CapyGames from "../src/assets/images/capyImages/capyGames.svg";
import Header from "@/src/components/Header/Header";

import { router } from "expo-router";
import api from "@/src/utils/api";

type Game = {
  id: number;
  title: string;
  description: string;
  thumbnailUrl: string;
  type: string;
  difficultyLevel: number;
};

const GamePages = () => {
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    carregarJogos();
  }, []);

  const carregarJogos = async () => {
    try {
      const response = await api.get("/games");


      setGames(response.data);
    } catch (error) {
      console.error("Erro ao carregar jogos:", error);
    } finally {
      setLoading(false);
    }
  };

  const getGameRoute = (type: string) => {
    switch (type) {
      case "sequencing":
        return "sequencingGame";

      case "memory":
        return "memoryGame";

      case "equality":
        return "equalityGame";

      default:
        return "";
    }
  };

  const getIcone = (type: string) => {
    switch (type) {
      case "sequencing":
        return { nome: "reorder-four" as const, cor: "#F5B700" };
      case "memory":
        return { nome: "albums" as const, cor: "#2F8FD8" };
      case "equality":
        return { nome: "scale" as const, cor: "#4CAF50" };
      case "blocks":
        return { nome: "cube" as const, cor: "#E8615A" };
      default:
        return { nome: "game-controller" as const, cor: "#2F8FD8" };
    }
  };

  const abrirJogo = (game: Game) => {
    if (game.type === "blocks") {
      router.push({
        pathname: "/blocksGame",
        params: { gameId: game.id.toString() },
      });
      return;
    }

    router.push({
      pathname: "/dificultyPages",
      params: {
        game: getGameRoute(game.type),
        gameId: game.id.toString(),
      },
    });
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ImageBackground
        source={wallpaper2}
        style={styles.container}
        resizeMode="cover"
      >
        <Header
          icon="arrow-back"
          onPress={() => {
            router.push("/homePage");
          }}
          headerStyle={{ backgroundColor: "#A8DAFF" }}
          buttonStyle={{ backgroundColor: "#69B9F7" }}
        />

        <View style={styles.containerImg}>
          <Text style={styles.textStyle}>O que vamos jogar?</Text>

          <CapyGames style={styles.imgStyle} />
        </View>

        {loading ? (
          <ActivityIndicator size="large" style={styles.loading} />
        ) : (
          <FlatList
            data={games}
            horizontal
            keyExtractor={(item) => item.id.toString()}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.carrossel}
            style={styles.listaCarrossel}
            renderItem={({ item }) => {
              const icone = getIcone(item.type);
              return (
                <Pressable
                  style={styles.cartaoJogo}
                  accessibilityRole="button"
                  accessibilityLabel={`Jogo ${item.title}`}
                  onPress={() => abrirJogo(item)}
                >
                  <View style={[styles.circuloJogo, { borderColor: icone.cor }]}>
                    <Ionicons name={icone.nome} size={64} color={icone.cor} />
                  </View>
                  <Text style={styles.tituloJogo}>{item.title}</Text>
                </Pressable>
              );
            }}
          />
        )}
      </ImageBackground>
    </SafeAreaView>
  );
};

export default GamePages;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#D7ECFB",
  },

  imgStyle: {
    height: 125,
    width: 291,
  },

  containerImg: {
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
  },

  textStyle: {
    fontSize: 24,
    fontFamily: "Poppins",
    fontWeight: "bold",
    textTransform: "uppercase",
    color: "#297AB8",
    marginTop: 20,
  },

  loading: {
    marginTop: 30,
  },
  listaCarrossel: {
    flexGrow: 0,
    marginTop: 20,
  },
  carrossel: {
    paddingHorizontal: 20,
    gap: 16,
    alignItems: "center",
  },
  cartaoJogo: {
    width: 160,
    alignItems: "center",
  },
  circuloJogo: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 8,
    backgroundColor: "#FFF",
    alignItems: "center",
    justifyContent: "center",
  },
  tituloJogo: {
    marginTop: 14,
    fontFamily: "Poppins_600SemiBold",
    fontSize: 16,
    color: "#32538D",
    textAlign: "center",
  },
});
