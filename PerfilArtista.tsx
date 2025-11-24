import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  Image,
  ImageBackground,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ScrollView,
  Animated,
} from 'react-native';
import { HeartIcon, PlayIcon, PauseIcon, CheckIcon } from 'phosphor-react-native';
import { Audio } from 'expo-av';
import { LinearGradient } from 'expo-linear-gradient';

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

const artistaMock: Artista = {
  nome: 'Luna Silva',
  albuns: [
    { id: '1', titulo: 'Ecos da Lua', imagem: 'https://picsum.photos/300/300?random=1' },
    { id: '2', titulo: 'Cores do Vento', imagem: 'https://picsum.photos/300/300?random=2' },
    { id: '3', titulo: 'Noite Serena', imagem: 'https://picsum.photos/300/300?random=3' },
    { id: '4', titulo: 'Mar Aberto', imagem: 'https://picsum.photos/300/300?random=4' },
  ],
  imagemPerfil: 'https://picsum.photos/200/200?random=100',
  descricao:
    'Cantora e compositora independente misturando pop alternativo e soul. Iniciou sua carreira nas ruas de São Paulo e hoje acumula milhões de streams nas plataformas digitais.',
  musica: require('../musicas/music1.mp3'),
};

// 🔹 Mock do feed de notícias
const feedNoticias = [
  {
    id: 'n1',
    titulo: 'Novo single "Luzes da Cidade" disponível!',
    data: 'Hoje',
    descricao: 'Faixa com beats eletrônicos e vocal suave, perfeita para playlists lo-fi e chill.',
  },
  {
    id: 'n2',
    titulo: 'EP "Noites em São Paulo" será lançado na próxima semana',
    data: 'Há 3 dias',
    descricao: 'Projeto conceito inspirado em histórias reais de artistas independentes urbanos.',
  },
  {
    id: 'n3',
    titulo: 'Sessão ao vivo no Nowear Studio',
    data: 'Há 1 semana',
    descricao: 'Performance acústica exclusiva com versões intimistas das faixas mais ouvidas.',
  },
];

export default function PerfilArtista() {
  const [liked, setLiked] = useState(false);
  const [followers, setFollowers] = useState(12400);
  const [plays, setPlays] = useState(320000);
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // 🔹 Estados seguir / seguindo / deixar de seguir
  const [seguindo, setSeguindo] = useState(false);
  const [mostrarUnfollow, setMostrarUnfollow] = useState(false);
  const seguirScale = useRef(new Animated.Value(1)).current;

  // 🔹 Estado da aba ativa: 'feed' | 'albuns' | 'apoio'
  const [abaAtiva, setAbaAtiva] = useState<'feed' | 'albuns' | 'apoio'>('feed');

  const artista = artistaMock;

  // Simula contador de plays aumentando
  useEffect(() => {
    const intervalo = setInterval(() => {
      setPlays((prev) => prev + Math.floor(Math.random() * 10));
    }, 2000);

    return () => clearInterval(intervalo);
  }, []);

  // ❤️ Like
  const toggleLike = () => {
    setLiked((prevLiked) => {
      const novoEstado = !prevLiked;

      setFollowers((prevFollowers) =>
        novoEstado ? prevFollowers + 1 : prevFollowers - 1,
      );

      return novoEstado;
    });
  };

  // 🔹 Seguir
  const handleSeguir = () => {
    Animated.sequence([
      Animated.timing(seguirScale, {
        toValue: 1.08,
        duration: 120,
        useNativeDriver: true,
      }),
      Animated.timing(seguirScale, {
        toValue: 1,
        duration: 120,
        useNativeDriver: true,
      }),
    ]).start();

    setSeguindo(true);
    setMostrarUnfollow(false);
  };

  // 🔹 Abrir/fechar "Deixar de seguir"
  const handleAbrirUnfollow = () => {
    setMostrarUnfollow((prev) => !prev);
  };

  // 🔹 Deixar de seguir
  const handleUnfollow = () => {
    setSeguindo(false);
    setMostrarUnfollow(false);
  };

  // ▶ Controle de áudio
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

  // 🔹 Render de cada aba
  const renderConteudo = () => {
    if (abaAtiva === 'feed') {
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

    if (abaAtiva === 'albuns') {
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
                <ImageBackground source={{ uri: item.imagem }} style={styles.albumImg} />
                <Text style={styles.albumTitulo}>{item.titulo}</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      );
    }

    // abaAtiva === 'apoio'
    return (
      <View style={styles.apoioContainer}>
        <Text style={styles.apoioTexto}>
          Apoie o trabalho da {artista.nome} e ajude a manter a produção independente viva.
        </Text>

        <Text style={styles.apoioSubtitulo}>Formas de apoio</Text>

        <View style={styles.apoioOpcoes}>
          <TouchableOpacity style={styles.apoioBtn}>
            <Text style={styles.apoioValor}>R$ 2</Text>
            <Text style={styles.apoioLabel}>Cafezinho simbólico</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.apoioBtn}>
            <Text style={styles.apoioValor}>R$ 15</Text>
            <Text style={styles.apoioLabel}>Apoio mensal</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.apoioBtn}>
            <Text style={styles.apoioValor}>R$ 30</Text>
            <Text style={styles.apoioLabel}>Produtor independente</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.apoioExtraBox}>
          <Text style={styles.apoioExtraTitulo}>Benefícios para apoiadores</Text>
          <Text style={styles.apoioExtraItem}>• Acesso antecipado a lançamentos</Text>
          <Text style={styles.apoioExtraItem}>• Conteúdos de bastidores</Text>
          <Text style={styles.apoioExtraItem}>• Participação em seleções de setlist</Text>
        </View>

        <TouchableOpacity style={styles.apoioContatoBtn}>
          <Text style={styles.apoioContatoText}>Entrar em contato com o artista</Text>
        </TouchableOpacity>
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
              {followers.toLocaleString('pt-BR')} seguidores
            </Text>
            <Text style={styles.seguidores}>
              {plays.toLocaleString('pt-BR')} plays 🎧
            </Text>

            {/* Botões */}
            <View style={styles.actions}>
              <Animated.View style={{ transform: [{ scale: seguirScale }] }}>
                {!seguindo ? (
                  // BOTÃO SEGUIR
                  <TouchableOpacity onPress={handleSeguir}>
                    <LinearGradient
                      colors={['#4F46E5', '#6366F1']}
                      style={styles.botaoSeguir}
                    >
                      <Text style={styles.textoBotao}>Seguir</Text>
                    </LinearGradient>
                  </TouchableOpacity>
                ) : (
                  <View>
                    {/* BOTÃO SEGUINDO */}
                    <TouchableOpacity
                      onPress={handleAbrirUnfollow}
                      style={[
                        styles.botaoSeguir,
                        { backgroundColor: '#059669', flexDirection: 'row' },
                      ]}
                    >
                      <CheckIcon size={18} color="#ECFDF5" style={{ marginRight: 6 }} />
                      <Text style={styles.textoBotao}>Seguindo</Text>
                    </TouchableOpacity>

                    {/* MENU "DEIXAR DE SEGUIR" */}
                    {mostrarUnfollow && (
                      <TouchableOpacity
                        onPress={handleUnfollow}
                        style={styles.unfollowBtn}
                      >
                        <Text style={styles.unfollowText}>Deixar de seguir</Text>
                      </TouchableOpacity>
                    )}
                  </View>
                )}
              </Animated.View>

              {/* Like */}
              <TouchableOpacity onPress={toggleLike} style={styles.likeBtn}>
                <HeartIcon
                  size={28}
                  weight={liked ? 'fill' : 'regular'}
                  color={liked ? '#EF4444' : '#CBD5E1'}
                />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Descrição */}
        <Text style={styles.descricao}>{artista.descricao}</Text>

        {/* TABS */}
        <Text style={styles.subtitulo}>Conteúdo</Text>

        <View style={styles.tabBar}>
          <TouchableOpacity
            style={[
              styles.tabItem,
              abaAtiva === 'feed' && styles.tabItemAtivo,
            ]}
            onPress={() => setAbaAtiva('feed')}
          >
            <Text
              style={[
                styles.tabText,
                abaAtiva === 'feed' && styles.tabTextAtivo,
              ]}
            >
              Feed
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.tabItem,
              abaAtiva === 'albuns' && styles.tabItemAtivo,
            ]}
            onPress={() => setAbaAtiva('albuns')}
          >
            <Text
              style={[
                styles.tabText,
                abaAtiva === 'albuns' && styles.tabTextAtivo,
              ]}
            >
              Álbuns
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.tabItem,
              abaAtiva === 'apoio' && styles.tabItemAtivo,
            ]}
            onPress={() => setAbaAtiva('apoio')}
          >
            <Text
              style={[
                styles.tabText,
                abaAtiva === 'apoio' && styles.tabTextAtivo,
              ]}
            >
              Apoiar
            </Text>
          </TouchableOpacity>
        </View>

        {/* CONTEÚDO DE CADA ABA */}
        {renderConteudo()}
      </ScrollView>

      {/* Player fixo */}
      <View  style={styles.player}>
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
    backgroundColor: '#0F172A',
  },
  container: {
    padding: 20,
    marginBottom: 80,
  },
  header: {
    flexDirection: 'row',
    marginTop: 25,
    marginBottom: 20,
  },
  fotoPerfil: {
    width: 100,
    height: 100,
    borderRadius: 60,
    borderWidth: 2,
    borderColor: '#A5B4FC',
  },
  info: {
    marginLeft: 20,
    flex: 1,
  },
  nome: {
    fontSize: 22,
    fontWeight: '700',
    color: '#E2E8F0',
  },
  seguidores: {
    color: '#CBD5E1',
    marginVertical: 2,
  },
  actions: {
    flexDirection: 'row',
    marginTop: 6,
    columnGap: 10,
  },
  botaoSeguir: {
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 999,
  },
  textoBotao: {
    color: '#F8FAFC',
    fontWeight: '700',
    fontSize: 14,
  },
  likeBtn: {
    padding: 6,
  },
  unfollowBtn: {
    marginTop: 4,
    paddingVertical: 6,
    borderRadius: 6,
    backgroundColor: '#1E293B',
    borderWidth: 1,
    borderColor: '#475569',
    alignItems: 'center',
  },
  unfollowText: {
    color: '#FCA5A5',
    fontWeight: '600',
  },
  descricao: {
    color: '#E2E8F0',
    marginVertical: 20,
  },
  subtitulo: {
    color: '#A5B4FC',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
  },

  // Tabs
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#020617',
    borderRadius: 999,
    padding: 3,
    marginBottom: 4,
  },
  tabItem: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 999,
    alignItems: 'center',
  },
  tabItemAtivo: {
    backgroundColor: '#4F46E5',
  },
  tabText: {
    color: '#9CA3AF',
    fontSize: 13,
    fontWeight: '500',
  },
  tabTextAtivo: {
    color: '#F9FAFB',
    fontWeight: '700',
  },

  // Feed
  newsCard: {
    backgroundColor: '#0B1220',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#C4B5FD',
  },
  newsTitle: {
    color: '#E5E7EB',
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 4,
  },
  newsMeta: {
    color: '#9CA3AF',
    fontSize: 11,
    marginBottom: 4,
  },
  newsDesc: {
    color: '#CBD5E1',
    fontSize: 13,
  },

  // Álbuns
  albumCard: {
    flex: 1,
    backgroundColor: '#1E293B',
    margin: 6,
    padding: 8,
    borderRadius: 12,
    alignItems: 'center',
  },
  albumImg: {
    width: '100%',
    height: 140,
    borderRadius: 10,
  },
  albumTitulo: {
    color: '#E0E7FF',
    textAlign: 'center',
    marginTop: 6,
  },

  // Apoiar
  apoioContainer: {
    marginTop: 12,
    padding: 12,
    backgroundColor: '#020617',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#C4B5FD',
  },
  apoioTexto: {
    color: '#E5E7EB',
    fontSize: 13,
    marginBottom: 10,
  },
  apoioSubtitulo: {
    color: '#A5B4FC',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  apoioOpcoes: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  apoioBtn: {
    flex: 1,
    marginHorizontal: 3,
    paddingVertical: 10,
    paddingHorizontal: 6,
    borderRadius: 10,
    backgroundColor: '#111827',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#1F2937',
  },
  apoioValor: {
    color: '#A5B4FC',
    fontWeight: '700',
    fontSize: 14,
  },
  apoioLabel: {
    color: '#9CA3AF',
    fontSize: 11,
    marginTop: 2,
    textAlign: 'center',
  },
  apoioExtraBox: {
    backgroundColor: '#020617',
    borderRadius: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: '#1F2937',
    marginBottom: 10,
  },
  apoioExtraTitulo: {
    color: '#E5E7EB',
    fontWeight: '600',
    marginBottom: 4,
  },
  apoioExtraItem: {
    color: '#9CA3AF',
    fontSize: 12,
  },
  apoioContatoBtn: {
    marginTop: 4,
    borderRadius: 999,
    paddingVertical: 8,
    alignItems: 'center',
    backgroundColor: '#4F46E5',
  },
  apoioContatoText: {
    color: '#F9FAFB',
    fontWeight: '600',
    fontSize: 13,
  },

  // Player
  player: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#1E293B',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderColor: '#334155',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  playerText: {
    color: '#E2E8F0',
  },
});
