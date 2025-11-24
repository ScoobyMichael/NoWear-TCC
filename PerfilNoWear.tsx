import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ScrollView,
  Animated,
} from "react-native";
import { PlayIcon, PauseIcon, PencilSimple, UploadSimple } from "phosphor-react-native";
import { Audio } from "expo-av";
import { LinearGradient } from "expo-linear-gradient";
import { useNavigation } from "@react-navigation/native";

// 👉 se você tiver um RootStackParamList, pode tipar aqui.
// usei any pra não travar.
const useAppNavigation = () => useNavigation<any>();

type Album = {
  id: string;
  titulo: string;
  imagem: string;
};

type Artista = {
  nome: string;
  albuns: Album[];
  imagemPerfil: string;
  descricao: string;
  musica: any;
};

type AbaTipo = "feed" | "albuns" | "apoiadores";

const artistaMock: Artista = {
  nome: "Luna Silva",
  albuns: [
    { id: "1", titulo: "Ecos da Lua", imagem: "https://picsum.photos/300/300?random=1" },
    { id: "2", titulo: "Cores do Vento", imagem: "https://picsum.photos/300/300?random=2" },
    { id: "3", titulo: "Noite Serena", imagem: "https://picsum.photos/300/300?random=3" },
    { id: "4", titulo: "Mar Aberto", imagem: "https://picsum.photos/300/300?random=4" },
  ],
  imagemPerfil: "https://picsum.photos/200/200?random=100",
  descricao:
    "Cantora e compositora independente misturando pop alternativo e soul. Iniciou sua carreira nas ruas de São Paulo e hoje acumula milhões de streams nas plataformas digitais.",
  musica: require("../musicas/music1.mp3"),
};

const feedNoticias = [
  {
    id: "n1",
    titulo: 'Novo single "Luzes da Cidade" disponível!',
    data: "Hoje",
    descricao:
      "Faixa com beats eletrônicos e vocal suave, perfeita para playlists lo-fi e chill.",
  },
  {
    id: "n2",
    titulo: 'EP "Noites em São Paulo" será lançado na próxima semana',
    data: "Há 3 dias",
    descricao:
      "Projeto conceito inspirado em histórias reais de artistas independentes urbanos.",
  },
  {
    id: "n3",
    titulo: "Sessão ao vivo no Nowear Studio",
    data: "Há 1 semana",
    descricao:
      "Performance acústica exclusiva com versões intimistas das faixas mais ouvidas.",
  },
];

// 🔹 Mock dos apoiadores
const apoiadoresMock = [
  { id: "a1", nome: "João Santos", plano: "Cafezinho simbólico", valor: 2, data: "Hoje" },
  { id: "a2", nome: "Marina Costa", plano: "Apoio mensal", valor: 15, data: "Ontem" },
  { id: "a3", nome: "DJ K-Lok", plano: "Produtor independente", valor: 30, data: "Esta semana" },
];

const totalMensal = apoiadoresMock.reduce((acc, item) => acc + item.valor, 0);
const totalApoiadores = apoiadoresMock.length;

export default function PerfilNoWear() {
  const navigation = useAppNavigation();

  const [followers] = useState(12400);
  const [plays, setPlays] = useState(320000);
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const [abaAtiva, setAbaAtiva] = useState<AbaTipo>("feed");

  const artista = artistaMock;

  // animação para botões de ação (editar/upload)
  const actionScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const intervalo = setInterval(() => {
      setPlays((prev) => prev + Math.floor(Math.random() * 10));
    }, 2000);

    return () => clearInterval(intervalo);
  }, []);

  const playPause = async () => {
    if (!sound) {
      const { sound: newSound } = await Audio.Sound.createAsync(artista.musica);
      setSound(newSound);
      await newSound.playAsync();
      setIsPlaying(true);
    } else {
      if (isPlaying) {
        await sound.pauseAsync();
        setIsPlaying(false);
      } else {
        await sound.playAsync();
        setIsPlaying(true);
      }
    }
  };

  useEffect(() => {
    return sound
      ? () => {
          sound.unloadAsync();
        }
      : undefined;
  }, [sound]);

  const handlePressUpload = () => {
    // nome da rota precisa existir no seu navigator
    navigation.navigate("PainelArtista");
  };

  const handlePressEditar = () => {
    Animated.sequence([
      Animated.timing(actionScale, {
        toValue: 1.05,
        duration: 120,
        useNativeDriver: true,
      }),
      Animated.timing(actionScale, {
        toValue: 1,
        duration: 120,
        useNativeDriver: true,
      }),
    ]).start();

    // aqui depois você pode navegar pra uma tela de edição de perfil
    // navigation.navigate("EditarPerfil");
  };

  const renderConteudo = () => {
    if (abaAtiva === "feed") {
      return (
        <View style={{ marginTop: 12 }}>
          {feedNoticias.map((item) => (
            <View key={item.id} style={styles.newsCard}>
              <Text style={styles.newsTitle}>{item.titulo}</Text>
              <Text style={styles.newsMeta}>{item.data} · Lançamentos & novidades</Text>
              <Text style={styles.newsDesc}>{item.descricao}</Text>
            </View>
          ))}
        </View>
      );
    }

    if (abaAtiva === "albuns") {
      return (
        <FlatList
          data={artista.albuns}
          keyExtractor={(item) => item.id}
          numColumns={2}
          scrollEnabled={false}
          contentContainerStyle={{ marginTop: 12 }}
          renderItem={({ item }) => (
            <View style={styles.albumCard}>
              <TouchableOpacity>
                <Image source={{ uri: item.imagem }} style={styles.albumImg} />
                <Text style={styles.albumTitulo}>{item.titulo}</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      );
    }

    // abaAtiva === "apoiadores"
    return (
      <View style={styles.apoioContainer}>
        <Text style={styles.apoioTexto}>
          Aqui você acompanha em tempo real o apoio que está recebendo dentro do Nowear.
        </Text>

        {/* RESUMO GERAL */}
        <View style={styles.resumoBox}>
          <View style={styles.resumoItem}>
            <Text style={styles.resumoLabel}>Apoiadores ativos</Text>
            <Text style={styles.resumoValor}>{totalApoiadores}</Text>
          </View>
          <View style={styles.resumoItem}>
            <Text style={styles.resumoLabel}>Total estimado / mês</Text>
            <Text style={styles.resumoValor}>R$ {totalMensal.toFixed(2)}</Text>
          </View>
        </View>

        <Text style={styles.apoioSubtitulo}>Últimos apoios</Text>

        {apoiadoresMock.map((ap) => (
          <View key={ap.id} style={styles.apoioLinha}>
            <View>
              <Text style={styles.apoioNome}>{ap.nome}</Text>
              <Text style={styles.apoioPlano}>
                {ap.plano} · {ap.data}
              </Text>
            </View>
            <Text style={styles.apoioValorCard}>R$ {ap.valor.toFixed(2)}</Text>
          </View>
        ))}

        <View style={styles.apoioExtraBox}>
          <Text style={styles.apoioExtraTitulo}>Dica para você, artista</Text>
          <Text style={styles.apoioExtraItem}>• Agradeça seus apoiadores no feed.</Text>
          <Text style={styles.apoioExtraItem}>• Crie conteúdos exclusivos para quem apoia.</Text>
          <Text style={styles.apoioExtraItem}>• Mostre a evolução dos seus projetos com essa ajuda.</Text>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.tela}>
      <ScrollView style={styles.container}>
        {/* Cabeçalho */}
        <View style={styles.header}>
          <Image source={{ uri: artista.imagemPerfil }} style={styles.fotoPerfil} />

          <View style={styles.info}>
            <Text style={styles.nome}>{artista.nome}</Text>

            <Text style={styles.seguidores}>
              {followers.toLocaleString("pt-BR")} seguidores
            </Text>
            <Text style={styles.seguidores}>
              {plays.toLocaleString("pt-BR")} plays 🎧
            </Text>

            {/* Botões de ação: Editar / Upload */}
            <View style={styles.actions}>
              <Animated.View style={{ transform: [{ scale: actionScale }] }}>
                <TouchableOpacity onPress={handlePressEditar}>
                  <LinearGradient
                    colors={["#4F46E5", "#6366F1"]}
                    style={styles.botaoEditar}
                  >
                    <PencilSimple size={18} color="#F9FAFB" style={{ marginRight: 6 }} />
                    <Text style={styles.textoBotao}>Editar Perfil</Text>
                  </LinearGradient>
                </TouchableOpacity>
              </Animated.View>

              <TouchableOpacity onPress={handlePressUpload}>
                <View style={styles.botaoUpload}>
                  <UploadSimple size={20} color="#F9FAFB" style={{ marginRight: 6 }} />
                  <Text style={styles.textoBotao}>Upload / Gerenciar</Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Descrição */}
        <Text style={styles.descricao}>{artista.descricao}</Text>

        {/* TABS */}
        <Text style={styles.subtitulo}>Seu conteúdo</Text>

        <View style={styles.tabBar}>
          <TouchableOpacity
            style={[styles.tabItem, abaAtiva === "feed" && styles.tabItemAtivo]}
            onPress={() => setAbaAtiva("feed")}
          >
            <Text
              style={[styles.tabText, abaAtiva === "feed" && styles.tabTextAtivo]}
            >
              Feed
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tabItem, abaAtiva === "albuns" && styles.tabItemAtivo]}
            onPress={() => setAbaAtiva("albuns")}
          >
            <Text
              style={[styles.tabText, abaAtiva === "albuns" && styles.tabTextAtivo]}
            >
              Álbuns
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.tabItem,
              abaAtiva === "apoiadores" && styles.tabItemAtivo,
            ]}
            onPress={() => setAbaAtiva("apoiadores")}
          >
            <Text
              style={[
                styles.tabText,
                abaAtiva === "apoiadores" && styles.tabTextAtivo,
              ]}
            >
              Apoiadores
            </Text>
          </TouchableOpacity>
        </View>

        {renderConteudo()}
      </ScrollView>

      {/* Player fixo */}
      <View style={styles.player}>
        <Text style={styles.playerText}>🎵 Tocando: {artista.nome} - Destaque</Text>

        <TouchableOpacity onPress={playPause}>
          {isPlaying ? (
            <PauseIcon size={32} color="#E2E8F0" />
          ) : (
            <PlayIcon size={32} color="#E2E8F0" />
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: "#0F172A",
  },
  container: {
    padding: 20,
    marginBottom: 80,
  },
  header: {
    flexDirection: "row",
    marginTop: 25,
    marginBottom: 20,
  },
  fotoPerfil: {
    width: 100,
    height: 100,
    borderRadius: 60,
    borderWidth: 2,
    borderColor: "#A5B4FC",
  },
  info: {
    marginLeft: 20,
    flex: 1,
  },
  nome: {
    fontSize: 22,
    fontWeight: "700",
    color: "#E2E8F0",
  },
  seguidores: {
    color: "#CBD5E1",
    marginVertical: 2,
  },
  actions: {
    flexDirection: "row",
    marginTop: 8,
    columnGap: 10,
    flexWrap: "wrap",
  },
  botaoEditar: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 999,
    flexDirection: "row",
    alignItems: "center",
  },
  botaoUpload: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 999,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#0EA5E9",
  },
  textoBotao: {
    color: "#F8FAFC",
    fontWeight: "700",
    fontSize: 13,
  },
  descricao: {
    color: "#E2E8F0",
    marginVertical: 20,
  },
  subtitulo: {
    color: "#A5B4FC",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 8,
  },
  tabBar: {
    flexDirection: "row",
    backgroundColor: "#020617",
    borderRadius: 999,
    padding: 3,
    marginBottom: 4,
  },
  tabItem: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 999,
    alignItems: "center",
  },
  tabItemAtivo: {
    backgroundColor: "#4F46E5",
  },
  tabText: {
    color: "#9CA3AF",
    fontSize: 13,
    fontWeight: "500",
  },
  tabTextAtivo: {
    color: "#F9FAFB",
    fontWeight: "700",
  },
  newsCard: {
    backgroundColor: "#0B1220",
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#C4B5FD",
  },
  newsTitle: {
    color: "#E5E7EB",
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 4,
  },
  newsMeta: {
    color: "#9CA3AF",
    fontSize: 11,
    marginBottom: 4,
  },
  newsDesc: {
    color: "#CBD5E1",
    fontSize: 13,
  },
  albumCard: {
    flex: 1,
    backgroundColor: "#1E293B",
    margin: 6,
    padding: 8,
    borderRadius: 12,
    alignItems: "center",
  },
  albumImg: {
    width: "100%",
    height: 140,
    borderRadius: 10,
  },
  albumTitulo: {
    color: "#E0E7FF",
    textAlign: "center",
    marginTop: 6,
  },
  apoioContainer: {
    marginTop: 12,
    padding: 12,
    backgroundColor: "#020617",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#C4B5FD",
  },
  apoioTexto: {
    color: "#E5E7EB",
    fontSize: 13,
    marginBottom: 10,
  },
  apoioSubtitulo: {
    color: "#A5B4FC",
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 8,
  },
  resumoBox: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#020617",
    borderRadius: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: "#1F2937",
    marginBottom: 12,
  },
  resumoItem: {
    flex: 1,
    marginHorizontal: 4,
  },
  resumoLabel: {
    color: "#9CA3AF",
    fontSize: 11,
    marginBottom: 4,
  },
  resumoValor: {
    color: "#A5B4FC",
    fontSize: 16,
    fontWeight: "700",
  },
  apoioLinha: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#020617",
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "#1F2937",
  },
  apoioNome: {
    color: "#E5E7EB",
    fontSize: 14,
    fontWeight: "600",
  },
  apoioPlano: {
    color: "#9CA3AF",
    fontSize: 11,
    marginTop: 2,
  },
  apoioValorCard: {
    color: "#A5B4FC",
    fontWeight: "700",
    fontSize: 14,
  },
  apoioExtraBox: {
    backgroundColor: "#020617",
    borderRadius: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: "#1F2937",
    marginTop: 10,
  },
  apoioExtraTitulo: {
    color: "#E5E7EB",
    fontWeight: "600",
    marginBottom: 4,
  },
  apoioExtraItem: {
    color: "#9CA3AF",
    fontSize: 12,
  },
  player: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#1E293B",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderColor: "#334155",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  playerText: {
    color: "#E2E8F0",
  },
});
