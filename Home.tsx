import React from 'react';
import {
  View,
  Text,
  FlatList,
  ScrollView,
  Pressable,
  ImageBackground,
  TouchableOpacity,
  Image,
} from 'react-native';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { CaretLeftIcon } from 'phosphor-react-native';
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

export default function Home() {
  const { session1, session2 } = Dados();
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();

  return (
    <ScrollView style={styles.container}>
      {/* Fundo com textura */}
      <Image
        style={{
          position: 'absolute',
          width: '100%',
          height: '115%',
          top: -80,
          opacity: 0.35, // 🔧 opacidade mais suave
        }}
        source={require('../../../../assets/fundo4.jpg')}
      />

      {/* Gradiente de topo com a paleta do NoWear */}
      <LinearGradient
        colors={['#8fa0f7ff', 'rgba(5,0,24,0.0)']}
        style={styles.headerGradient}
      />

      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <CaretLeftIcon size={26} color="#C4B5FD" weight="bold" />
        </TouchableOpacity>

        <View style={{ marginLeft: 12, flex: 1 }}>
          <Text
            style={{
              color: '#E5E7EB',
              fontSize: 16,
              fontWeight: '600',
            }}
          >
            Nowear • Perfil
          </Text>
          <Text
            style={{
              color: '#9CA3AF',
              fontSize: 12,
            }}
          >
            Artistas independentes, sem desgaste.
          </Text>
        </View>

        <Image
          style={styles.imgLogo}
          source={require('../../../../assets/logos1.png')}
          resizeMode="contain"
        />
      </View>

      {/* BOAS-VINDAS / CONTEXTO */}
      <View
        style={{
          paddingHorizontal: 20,
          marginBottom: 20,
          gap: 6,
        }}
      >
        <Text
          style={{
            color: '#F9FAFB',
            fontSize: 18,
            fontWeight: '700',
          }}
        >
          Descubra novos artistas 🎧
        </Text>
        <Text
          style={{
            color: '#9CA3AF',
            fontSize: 14,
          }}
        >
          Explore perfis, lançamentos e destaques da cena independente brasileira.
        </Text>

        {/* Chips de filtro / categorias */}
        <View
          style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            gap: 8,
            marginTop: 10,
          }}
        >
          {['Para você', 'Mais ouvidos', 'Estilos variados', 'Brasilidade','top10','Hit de verão'].map(
            (label) => (
              <View
                key={label}
                style={{
                  paddingHorizontal: 12,
                  paddingVertical: 6,
                  borderRadius: 999,
                  borderWidth: 1,
                  borderColor: 'rgba(196,181,253,0.6)',
                  backgroundColor: 'rgba(15,23,42,0.7)',
                }}
              >
                <Text
                  style={{
                    color: '#E5E7EB',
                    fontSize: 12,
                  }}
                >
                  {label}
                </Text>
              </View>
            ),
          )}
        </View>
      </View>

      {/* SESSÃO 1 – Perfis / Artistas (cards verticais) */}
      <View style={styles.secao1}>
        {session1.map((session) => (
          <View key={session.id} style={styles.bloco1}>
            <Text style={styles.titulosession}> {session.titulo} 🎭</Text>

            <FlatList
              style={styles.secao1_flat1}
              data={session.dados}
              keyExtractor={(item) => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: 12 }}
              renderItem={({ item }) => (
                <Pressable
                  style={styles.card}
                  onPress={() => navigation.navigate('PerfilArtista')}
                >
                  <ImageBackground
                    source={{ uri: item.imagem }}
                    style={styles.imagem}
                    imageStyle={styles.imagemFundo}
                  >
                    <View style={styles.overlay}>
                      <Text style={styles.nome}>{item.nome}</Text>
                      <Text style={styles.estilo}>{item.estilo}</Text>
                    </View>
                  </ImageBackground>
                </Pressable>
              )}
            />
          </View>
        ))}
      </View>

      {/* SESSÃO 2 – Novos lançamentos */}
      <View style={styles.main2}>
        <Text style={styles.titulosession}>
          🎧 Novos lançamentos independentes
        </Text>

        <View style={styles.secao2}>
          <FlatList
            style={styles.secao2_flat1}
            data={session2}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ paddingHorizontal: 12 }}
            renderItem={({ item }) => (
              <View key={item.id} style={styles.bloco2}>
                <FlatList
                  style={styles.secao2_flat2}
                  data={item.dados}
                  keyExtractor={(subItem) => subItem.id}
                  showsHorizontalScrollIndicator={false}
                  renderItem={({ item: musica }) => (
                    <View style={styles.overlay2}>
                      <Pressable
                        style={styles.card2}
                        onPress={() => navigation.navigate('Player')}
                      >
                        <ImageBackground
                          source={{ uri: musica.imagem }}
                          style={styles.imagem2}
                          imageStyle={styles.imagemFundo2}
                        />
                        <View style={styles.overlay2_titulo}>
                          <Text style={styles.nome2}>{musica.nome}</Text>
                        </View>
                      </Pressable>
                    </View>
                  )}
                />
              </View>
            )}
          />
        </View>
      </View>

      {/* SESSÃO 3 – Artistas em destaque (cards circulares) */}
      <View style={styles.main3}>
        <View style={styles.secao3}>
          {session1.map((session) => (
            <View key={session.id} style={styles.bloco3}>
              <Text style={styles.titulosession}>🔥 Artistas em destaque</Text>

              <FlatList
                style={styles.secao3_flat1}
                data={session.dados}
                keyExtractor={(item) => item.id}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{
                  paddingLeft: 16,
                  paddingRight: 24,
                }}
                renderItem={({ item }) => (
                  <Pressable
                    style={styles.card3}
                    onPress={() => navigation.navigate('Player')}
                  >
                    <ImageBackground
                      source={{ uri: item.imagem }}
                      style={styles.imagem3}
                      imageStyle={styles.imagemFundo3}
                      resizeMode="cover"
                    >
                      <View style={styles.overlay3}>
                        <Text style={styles.nome3}>{item.nome}</Text>
                      </View>
                    </ImageBackground>
                  </Pressable>
                )}
              />
            </View>
          ))}
        </View>
      </View>

      {/* SESSÃO 4 – Em alta no Nowear (segunda lista de lançamentos) */}
      <View style={styles.main2}>
        <Text style={styles.titulosession}>🚀 Em alta no Nowear</Text>

        <View style={styles.secao2}>
          <FlatList
            style={styles.secao2_flat1}
            data={session2}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ paddingHorizontal: 12 }}
            renderItem={({ item }) => (
              <View key={item.id} style={styles.bloco2}>
                <FlatList
                  style={styles.secao2_flat2}
                  data={item.dados}
                  keyExtractor={(subItem) => subItem.id}
                  showsHorizontalScrollIndicator={false}
                  renderItem={({ item: musica }) => (
                    <View style={styles.overlay2}>
                      <Pressable
                        style={styles.card2}
                        onPress={() => navigation.navigate('Player')}
                      >
                        <ImageBackground
                          source={{ uri: musica.imagem }}
                          style={styles.imagem2}
                          imageStyle={styles.imagemFundo2}
                        />
                        <View style={styles.overlay2_titulo}>
                          <Text style={styles.nome2}>{musica.nome}</Text>
                        </View>
                      </Pressable>
                    </View>
                  )}
                />
              </View>
            )}
          />
        </View>
      </View>

      {/* Espaço final pra não “grudar” no rodapé / TabBar */}
      <View style={{ height: 40 }} />
    </ScrollView>
  );
}
