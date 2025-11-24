import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, ScrollView, FlatList, ImageBackground } from 'react-native';
import { CaretLeftIcon, PencilSimpleIcon, MusicNotesIcon } from 'phosphor-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';

export default function Conta() {
  const navigation = useNavigation();

  const playlists = [
    { id: '1', nome: 'Favoritas 🎶', imagem: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4' },
    { id: '2', nome: 'Lo-Fi Beats 💜', imagem: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d' },
    { id: '3', nome: 'Acústicas 🎸', imagem: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f' },
  ];

  return (
    <ScrollView style={styles.container}>
      {/* 🔲 Fundo */}
      <Image
        style={styles.fundo}
        source={require('../../../../assets/fundo4.jpg')}
        resizeMode="cover"
      />

      {/* 🔙 Header minimalista */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <CaretLeftIcon size={34} color="#C4B5FD" weight="fill" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Perfil</Text>
        <Image
          style={styles.imgLogo}
          source={require('../../../../assets/logos1.png')}
          resizeMode="contain"
        />
      </View>

      {/* 👤 Perfil do usuário */}
      <View style={styles.profileSection}>
        <Image
          source={require('../../../../assets/fundo4.jpg')}
          style={styles.profilePic}
        />

        <Text style={styles.profileName}>Michael Douglas</Text>
        <Text style={styles.profileSubtitle}>Artista Independente 🎧</Text>

        <TouchableOpacity style={styles.editButton}>
          <PencilSimpleIcon size={20} color="#C4B5FD" />
          <Text style={styles.editText}>Editar Perfil</Text>
        </TouchableOpacity>
      </View>

      {/* 🎵 Suas playlists */}
      <View style={styles.playlistSection}>
        <Text style={styles.sectionTitle}>Suas Coleções</Text>

        <FlatList
          horizontal
          data={playlists}
          keyExtractor={(item) => item.id}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 16 }}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.card}>
              <ImageBackground
                source={{ uri: item.imagem }}
                style={styles.cardImage}
                imageStyle={styles.cardImageStyle}
              >
                <LinearGradient
                  colors={['transparent', 'rgba(0,0,0,0.8)']}
                  style={styles.gradientOverlay}
                />
                <Text style={styles.cardTitle}>{item.nome}</Text>
              </ImageBackground>
            </TouchableOpacity>
          )}
        />
      </View>

      {/* ⚙️ Opções */}
      <View style={styles.options}>
        <TouchableOpacity style={styles.optionItem}>
          <MusicNotesIcon size={24} color="#C4B5FD" />
          <Text style={styles.optionText}>Músicas Curtidas</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.optionItem}>
          <MusicNotesIcon size={24} color="#C4B5FD" />
          <Text style={styles.optionText}>Histórico de Reprodução</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.optionItem}>
          <MusicNotesIcon size={24} color="#C4B5FD" />
          <Text style={styles.optionText}>Configurações</Text>
        </TouchableOpacity>
      </View>
      
    </ScrollView>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
  fundo: {
    position: 'absolute',
    width: '100%',
    height: '110%',
    top: -60,
    opacity: 0.5,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 50,
    paddingHorizontal: 20,
    justifyContent:"flex-start",
    
  },imgLogo: {
    width: 110,
    height: 55,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#C4B5FD',
    opacity: 0.9,
    shadowColor: '#C4B5FD',
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    elevation: 6, // sombra Android
    marginLeft:'auto',
    marginRight:0
},
  backButton: {
    padding: 8,
    borderRadius: 40,
    backgroundColor: 'rgba(196,181,253,0.1)',
    marginRight: 15,
  },
  headerText: {
    color: '#C4B5FD',
    fontSize: 22,
    fontWeight: 'bold',
  },
  profileSection: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 25,
  },
  profilePic: {
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 3,
    borderColor: '#C4B5FD',
  },
  profileName: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 12,
  },
  profileSubtitle: {
    color: '#C4B5FD',
    fontSize: 14,
    marginBottom: 12,
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: '#C4B5FD',
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: 'rgba(196,181,253,0.1)',
  },
  editText: {
    color: '#C4B5FD',
    fontWeight: '500',
  },
  playlistSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 20,
    marginBottom: 10,
  },
  card: {
    width: 160,
    height: 160,
    marginRight: 12,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#C4B5FD',
  },
  cardImage: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  cardImageStyle: {
    borderRadius: 16,
  },
  gradientOverlay: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 16,
  },
  cardTitle: {
    color: '#C4B5FD',
    fontWeight: 'bold',
    fontSize: 14,
    textAlign: 'center',
    paddingVertical: 10,
  },
  options: {
    marginTop: 10,
    marginBottom: 60,
    paddingHorizontal: 25,
  },
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.1)',
  },
  optionText: {
    color: '#fff',
    fontSize: 16,
  },
  
  
});

