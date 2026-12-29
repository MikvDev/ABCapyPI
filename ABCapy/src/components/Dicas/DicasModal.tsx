import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { ArrowLeft, X, Volume2 } from "lucide-react-native";
import { useTalkBack } from "@/src/context/TalkBackContext";

type Dica = {
  id: string;
  titulo: string;
  passos: string[];
};

// Dicas baseadas no que o app realmente faz hoje
export const DICAS: Dica[] = [
  {
    id: "comecar",
    titulo: "Como começar",
    passos: [
      "Crie a conta do responsável e entre no app.",
      "Escolha a sua capivara arrastando para o lado.",
      "Digite seu nome para entrar na tela inicial.",
    ],
  },
  {
    id: "historias",
    titulo: "Histórias",
    passos: [
      "Toque na história que está com o botão COMEÇAR.",
      "Ao terminar uma história, a próxima da trilha é liberada.",
      "Cada história concluída dá 5 estrelas para a sua capivara.",
    ],
  },
  {
    id: "jogos",
    titulo: "Jogos",
    passos: [
      "Abra a tela de Jogos e escolha uma brincadeira.",
      "Brinque para treinar as letras, os números e a sequência.",
    ],
  },
  {
    id: "comunicacao",
    titulo: "Comunicação",
    passos: [
      "Toque nos cartões para montar uma frase.",
      "Use a frase montada para se comunicar com quem está perto.",
    ],
  },
  {
    id: "capivara",
    titulo: "Sua capivara",
    passos: [
      "Toque na capivara da tela inicial para ouvir como ela está.",
    ],
  },
];

type Props = {
  visivel: boolean;
  onFechar: () => void;
};

export default function DicasModal({ visivel, onFechar }: Props) {
  const { speak } = useTalkBack();
  const [dicaAberta, setDicaAberta] = useState<Dica | null>(null);
  const deslize = useRef(new Animated.Value(400)).current;

  // Sobe a folha ao abrir e desce ao fechar
  useEffect(() => {
    if (visivel) {
      deslize.setValue(400);
      Animated.spring(deslize, { toValue: 0, useNativeDriver: true, bounciness: 4 }).start();
    }
  }, [visivel, deslize]);

  const fechar = () => {
    Animated.timing(deslize, { toValue: 400, duration: 200, useNativeDriver: true }).start(() => {
      setDicaAberta(null);
      onFechar();
    });
  };

  const ouvir = (dica: Dica) => speak(`${dica.titulo}. ${dica.passos.join(" ")}`);

  return (
    <Modal visible={visivel} transparent animationType="fade" onRequestClose={fechar}>
      <View style={styles.fundo}>
        <Pressable style={StyleSheet.absoluteFill} onPress={fechar} accessibilityLabel="Fechar dicas" />

        <Animated.View style={[styles.folha, { transform: [{ translateY: deslize }] }]}>
          <View style={styles.cabecalho}>
            {dicaAberta ? (
              <Pressable onPress={() => setDicaAberta(null)} style={styles.botaoIcone} accessibilityLabel="Voltar às dicas">
                <ArrowLeft color="#333" size={22} />
              </Pressable>
            ) : (
              <View style={styles.botaoIcone} />
            )}

            <Text style={styles.titulo}>{dicaAberta ? dicaAberta.titulo : "Como jogar"}</Text>

            <Pressable onPress={fechar} style={styles.botaoIcone} accessibilityLabel="Fechar">
              <X color="#333" size={22} />
            </Pressable>
          </View>

          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 12 }}>
            {dicaAberta ? (
              <View>
                {dicaAberta.passos.map((passo, i) => (
                  <View key={i} style={styles.passo}>
                    <View style={styles.numero}>
                      <Text style={styles.numeroTexto}>{i + 1}</Text>
                    </View>
                    <Text style={styles.textoPasso}>{passo}</Text>
                  </View>
                ))}

                <Pressable style={styles.botaoOuvir} onPress={() => ouvir(dicaAberta)} accessibilityRole="button">
                  <Volume2 color="#FFF" size={20} />
                  <Text style={styles.textoOuvir}>Ouvir</Text>
                </Pressable>
              </View>
            ) : (
              DICAS.map((dica) => (
                <Pressable key={dica.id} style={styles.item} onPress={() => setDicaAberta(dica)} accessibilityRole="button">
                  <Text style={styles.textoItem}>{dica.titulo}</Text>
                  <Text style={styles.seta}>›</Text>
                </Pressable>
              ))
            )}
          </ScrollView>
        </Animated.View>
      </View>
    </Modal>
  );
}

const COR_TITULO = "#32538D";

const styles = StyleSheet.create({
  fundo: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "flex-end",
  },
  folha: {
    backgroundColor: "#FFF",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: 20,
    maxHeight: "75%",
  },
  cabecalho: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  botaoIcone: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  titulo: {
    fontSize: 20,
    fontWeight: "800",
    color: COR_TITULO,
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 2,
    borderColor: "#93CCF7",
    borderRadius: 16,
    paddingHorizontal: 18,
    paddingVertical: 16,
    marginBottom: 12,
  },
  textoItem: {
    fontSize: 17,
    fontWeight: "700",
    color: COR_TITULO,
  },
  seta: {
    fontSize: 24,
    color: "#93CCF7",
  },
  passo: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 14,
  },
  numero: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#59ADED",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  numeroTexto: {
    color: "#FFF",
    fontWeight: "800",
  },
  textoPasso: {
    flex: 1,
    fontSize: 16,
    color: "#4A5F82",
    lineHeight: 22,
  },
  botaoOuvir: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "#297AB8",
    borderBottomWidth: 6,
    borderBottomColor: "#1B5A8C",
    borderRadius: 16,
    paddingVertical: 12,
    marginTop: 6,
  },
  textoOuvir: {
    color: "#FFF",
    fontWeight: "800",
    fontSize: 16,
    textTransform: "uppercase",
  },
});
