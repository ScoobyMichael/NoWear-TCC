import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Image } from "react-native";
import * as DocumentPicker from "expo-document-picker";
import { UploadSimple, MusicNote, ImageSquare, NotePencil } from "phosphor-react-native";

// 👉 Tipo simples para arquivo selecionado
type PickedFile = {
  name: string;
  uri: string;
};

export default function PainelArtista() {
  const [musicFile, setMusicFile] = useState<PickedFile | null>(null);
  const [postImage, setPostImage] = useState<PickedFile | null>(null);

  // 📂 PICK MÚSICA
  const pickMusic = async () => {
    const result = await DocumentPicker.getDocumentAsync({
      type: "audio/*",
      copyToCacheDirectory: true,
    });

    // API nova do expo-document-picker: result.canceled + assets
    if (result.canceled) return;

    const file = result.assets[0];

    setMusicFile({
      name: file.name ?? "faixa sem nome",
      uri: file.uri,
    });
  };

  // 🖼 PICK IMAGEM PARA FEED
  const pickPostImage = async () => {
    const result = await DocumentPicker.getDocumentAsync({
      type: "image/*",
      copyToCacheDirectory: true,
    });

    if (result.canceled) return;

    const file = result.assets[0];

    setPostImage({
      name: file.name ?? "imagem",
      uri: file.uri,
    });
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Painel do Artista 🎤</Text>

      {/* UPLOAD MÚSICAS */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Enviar Música</Text>

        <TouchableOpacity style={styles.uploadButton} onPress={pickMusic}>
          <UploadSimple size={28} color="#CFAAFF" />
          <Text style={styles.uploadButtonText}>Selecionar arquivo</Text>
        </TouchableOpacity>

        {musicFile && (
          <Text style={styles.fileName}>Arquivo selecionado: {musicFile.name}</Text>
        )}

        <TextInput
          style={styles.input}
          placeholder="Nome da faixa"
          placeholderTextColor="#aaa"
        />
        <TextInput
          style={styles.input}
          placeholder="Gênero musical"
          placeholderTextColor="#aaa"
        />

        <TouchableOpacity style={styles.confirmButton}>
          <Text style={styles.confirmText}>Enviar Música</Text>
        </TouchableOpacity>
      </View>

      {/* GERENCIAR ÁLBUNS */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Gerenciar Álbuns</Text>

        <TouchableOpacity style={styles.actionButton}>
          <MusicNote size={26} color="#CFAAFF" />
          <Text style={styles.actionText}>Criar novo álbum</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton}>
          <ImageSquare size={26} color="#CFAAFF" />
          <Text style={styles.actionText}>Adicionar músicas ao álbum</Text>
        </TouchableOpacity>
      </View>

      {/* FEED DE NOTÍCIAS */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Atualizar Feed</Text>

        <TouchableOpacity style={styles.actionButton} onPress={pickPostImage}>
          <ImageSquare size={26} color="#CFAAFF" />
          <Text style={styles.actionText}>Adicionar imagem ao post</Text>
        </TouchableOpacity>

        {postImage && (
          <Image source={{ uri: postImage.uri }} style={styles.previewImage} />
        )}

        <TextInput
          style={styles.input}
          placeholder="Título da notícia"
          placeholderTextColor="#aaa"
        />

        <TextInput
          style={[styles.input, { height: 100 }]}
          placeholder="Conteúdo do post"
          placeholderTextColor="#aaa"
          multiline
        />

        <TouchableOpacity style={styles.confirmButton}>
          <NotePencil size={22} color="white" />
          <Text style={[styles.confirmText, { marginLeft: 5 }]}>
            Publicar no Feed
          </Text>
        </TouchableOpacity>
      </View>

      <View style={{ height: 50 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#0F0F1A",
    flex: 1,
    padding: 20,
  },
  title: {
    color: "white",
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },
  section: {
    backgroundColor: "#1A1A2E",
    padding: 15,
    borderRadius: 20,
    marginBottom: 25,
    borderWidth: 1,
    borderColor: "#3A0E63",
  },
  sectionTitle: {
    color: "#CFAAFF",
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
  },
  uploadButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#3A0E63",
    padding: 12,
    borderRadius: 15,
  },
  uploadButtonText: {
    color: "white",
    fontSize: 16,
    marginLeft: 10,
  },
  fileName: {
    color: "#ddd",
    marginTop: 10,
    marginBottom: 10,
  },
  input: {
    backgroundColor: "#151525",
    padding: 12,
    borderRadius: 12,
    color: "white",
    marginTop: 10,
  },
  confirmButton: {
    marginTop: 15,
    backgroundColor: "#8A00FF",
    padding: 14,
    borderRadius: 14,
    flexDirection: "row",
    justifyContent: "center",
  },
  confirmText: {
    color: "white",
    fontSize: 17,
    fontWeight: "bold",
  },
  actionButton: {
    backgroundColor: "#151525",
    padding: 12,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  actionText: {
    color: "#ddd",
    fontSize: 16,
    marginLeft: 10,
  },
  previewImage: {
    width: "100%",
    height: 160,
    borderRadius: 12,
    marginTop: 10,
  },
});
