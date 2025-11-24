import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { CaretLeftIcon, MusicNoteIcon } from 'phosphor-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Dados from '../inicioConfig/dados';
import styles from '../inicioConfig/style';

type RootStackParamList = {
  GetStarted: undefined;
  Logon: undefined;
  Register: undefined;
  Inicio: undefined;
  Player: undefined;
  Conta: undefined;
  PerfilArtista: undefined;
};

type Musica = {
  id: string;
  titulo: string;
  artista: string;
  genero: string;
};

const MOCK_MUSICAS: Musica[] = [
  { id: '1', titulo: 'Céu de Neon', artista: 'Luna Indie', genero: 'Indie' },
  { id: '2', titulo: 'Samba do Asfalto', artista: 'Batuque Urbano', genero: 'Samba' },
  { id: '3', titulo: 'NoWear Intro', artista: 'Coletivo Nowear', genero: 'Lo-fi' },
  { id: '4', titulo: 'Passos na Madrugada', artista: 'Beat&Poesia', genero: 'Rap' },
  { id: '5', titulo: 'Trilha Sem Fim', artista: 'Atlas Sonoro', genero: 'Instrumental' },
];

export default function Search() {
  const { session1, session2 } = Dados();
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();

  const [query, setQuery] = useState('');

  const musicasFiltradas = MOCK_MUSICAS.filter((musica) => {
    if (!query) return true;

    const texto = query.toLowerCase();
    return (
      musica.titulo.toLowerCase().includes(texto) ||
      musica.artista.toLowerCase().includes(texto) ||
      musica.genero.toLowerCase().includes(texto)
    );
  });

  return (
    <LinearGradient
      colors={['#1e1b4b', '#020617']}
      style={{ flex: 1,  }}
    >
      <View style={[styles.container, searchStyles.screen]}>
        {/* Header */}
        <View style={searchStyles.header}>
          <TouchableOpacity
            style={searchStyles.backButton}
            onPress={() => navigation.goBack()}
          >
            <CaretLeftIcon size={26} color="#E5E7EB" />
          </TouchableOpacity>

          <View>
            <Text style={searchStyles.headerTitle}>Buscar músicas</Text>
            <Text style={searchStyles.headerSubtitle}>
              Descubra novos artistas independentes 🎵
            </Text>
          </View>
        </View>

        {/* Barra de busca */}
        <View style={searchStyles.searchContainer}>
          <MusicNoteIcon size={20} color="#A5B4FC" />
          <TextInput
            placeholder="Buscar por música, artista ou gênero..."
            placeholderTextColor="#9CA3AF"
            style={searchStyles.searchInput}
            value={query}
            onChangeText={setQuery}
          />
        </View>

        {/* Título da seção */}
        <Text style={searchStyles.sectionTitle}>
          {query
            ? `Resultados para "${query}"`
            : 'Sugestões para você'}
        </Text>

        {/* Lista de resultados */}
        <FlatList
          data={musicasFiltradas}
          keyExtractor={(item) => item.id}
          contentContainerStyle={searchStyles.listContent}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={searchStyles.card}
              onPress={() => navigation.navigate('Player')}
            >
              <View style={searchStyles.iconCircle}>
                <MusicNoteIcon size={24} color="#C4B5FD" />
              </View>

              <View style={searchStyles.cardTextArea}>
                <Text style={searchStyles.cardTitle}>{item.titulo}</Text>
                <Text style={searchStyles.cardSubtitle}>
                  {item.artista} · {item.genero}
                </Text>
              </View>

              <Text style={searchStyles.playText}>Tocar</Text>
            </TouchableOpacity>
          )}
          ListEmptyComponent={
            <View style={searchStyles.emptyContainer}>
              <Text style={searchStyles.emptyText}>
                Nenhuma música encontrada 😢
              </Text>
              <Text style={searchStyles.emptySubText}>
                Tente buscar por outro nome, artista ou gênero.
              </Text>
            </View>
          }
        />
      </View>
    </LinearGradient>
  );
}

const searchStyles = StyleSheet.create({
  screen: {
    paddingHorizontal: 16,
    paddingTop: 32,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    columnGap: 12,
  },

  backButton: {
    width: 36,
    height: 36,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#4C1D95',
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerTitle: {
    color: '#E5E7EB',
    fontSize: 20,
    fontWeight: '700',
    marginTop:10
  },

  headerSubtitle: {
    color: '#9CA3AF',
    fontSize: 12,
    marginTop: 2,
  },

  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#020617',
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#4C1D95',
    columnGap: 10,
    marginBottom: 16,
  },

  searchInput: {
    flex: 1,
    color: '#E5E7EB',
    fontSize: 14,
  },

  sectionTitle: {
    color: '#E5E7EB',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },

  listContent: {
    paddingBottom: 24,
  },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#020617',
    padding: 12,
    borderRadius: 16,
    marginBottom: 10,
    columnGap: 12,
    borderWidth: 1,
    borderColor: '#4C1D95',
  },

  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#A855F7',
    alignItems: 'center',
    justifyContent: 'center',
  },

  cardTextArea: {
    flex: 1,
  },

  cardTitle: {
    color: '#E5E7EB',
    fontSize: 14,
    fontWeight: '600',
  },

  cardSubtitle: {
    color: '#9CA3AF',
    fontSize: 12,
    marginTop: 2,
  },

  playText: {
    color: '#C4B5FD',
    fontSize: 12,
    fontWeight: '600',
  },

  emptyContainer: {
    marginTop: 32,
    alignItems: 'center',
  },

  emptyText: {
    color: '#E5E7EB',
    fontSize: 14,
    fontWeight: '600',
  },

  emptySubText: {
    color: '#9CA3AF',
    fontSize: 12,
    marginTop: 4,
    textAlign: 'center',
  },
});
