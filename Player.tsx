import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated, FlatList } from 'react-native';
import { Audio } from 'expo-av';
import { Play, Pause, SkipBack, SkipForward, Heart, ListBullets } from 'phosphor-react-native';
import Slider from '@react-native-community/slider'; // ✅ Slider estável no Expo

export default function Player() {
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(1);
  const [rotateAnim] = useState(new Animated.Value(0));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showList, setShowList] = useState(false);        // 👈 mostra/oculta lista de músicas
  const [favorites, setFavorites] = useState<Set<number>>(new Set()); // 👈 ids favoritos (por índice)
  const intervalRef = useRef<number | null>(null);

  // 🎵 Lista de músicas
  const playlist = [
    {
      title: 'Minha Música 1',
      artist: 'Artista 1',
      file: require('../musicas/music1.mp3'),
      cover: require('../musicas/capa1.jpg'),
    },
    {
      title: 'Minha Música 2',
      artist: 'Artista 2',
      file: require('../musicas/music2.mp3'),
      cover: require('../musicas/capa2.jpg'),
    },
    {
      title: 'Minha Música 3',
      artist: 'Artista 3',
      file: require('../musicas/music3.mp3'),
      cover: require('../musicas/capa3.jpg'),
    },
  ];

  // 🔊 Carrega uma música da playlist
  async function loadSound(index: number, autoplay = true) {
    if (sound) {
      await sound.unloadAsync();
      if (intervalRef.current) clearInterval(intervalRef.current);
    }

    const { sound: newSound } = await Audio.Sound.createAsync(playlist[index].file, {
      shouldPlay: autoplay,
    });
    setSound(newSound);
    setIsPlaying(autoplay);

    const status = await newSound.getStatusAsync();
    if ('isLoaded' in status && status.isLoaded) {
      setDuration(status.durationMillis || 1);
      setPosition(0);
    }

    // Atualiza progresso
    intervalRef.current = setInterval(async () => {
      const s = await newSound.getStatusAsync();
      if ('isLoaded' in s && s.isLoaded) {
        setPosition(s.positionMillis || 0);
        if (s.didJustFinish) {
          handleNext(); // ⏭ Vai pra próxima ao terminar
        }
      }
    }, 500) as unknown as number;

    // Animação da capa
    rotateAnim.setValue(0);
    Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 4000,
        useNativeDriver: true,
      })
    ).start();
  }

  // ▶️⏸ Play/Pause
  async function playPause() {
    if (!sound) {
      await loadSound(currentIndex);
    } else {
      const status = await sound.getStatusAsync();
      if ('isLoaded' in status && status.isLoaded) {
        if (status.isPlaying) {
          await sound.pauseAsync();
          setIsPlaying(false);
          rotateAnim.stopAnimation();
        } else {
          await sound.playAsync();
          setIsPlaying(true);
          Animated.loop(
            Animated.timing(rotateAnim, {
              toValue: 1,
              duration: 4000,
              useNativeDriver: true,
            })
          ).start();
        }
      }
    }
  }

  // ⏭ Próxima música
  async function handleNext() {
    const nextIndex = (currentIndex + 1) % playlist.length;
    setCurrentIndex(nextIndex);
    await loadSound(nextIndex);
  }

  // ⏮ Música anterior
  async function handlePrev() {
    const prevIndex = (currentIndex - 1 + playlist.length) % playlist.length;
    setCurrentIndex(prevIndex);
    await loadSound(prevIndex);
  }

  // ▶️ Tocar uma música da lista
  async function handleSelect(index: number) {
    setCurrentIndex(index);
    setShowList(false);
    await loadSound(index);
  }

  // ❤️ Favoritar / desfavoritar atual
  function toggleFavoriteCurrent() {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(currentIndex)) next.delete(currentIndex);
      else next.add(currentIndex);
      return next;
    });
  }

  // 🎚 Controle manual do tempo
  async function onSeek(value: number) {
    if (sound) {
      await sound.setPositionAsync(value);
      setPosition(value);
    }
  }

  // ⏱ Formata tempo
  function formatTime(ms: number) {
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  }

  // 🧹 Limpeza
  useEffect(() => {
    loadSound(currentIndex);
    return () => {
      if (sound) sound.unloadAsync();
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const rotate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const isCurrentFav = favorites.has(currentIndex);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>🎶 NoWear Player</Text>

      <Animated.Image
        source={playlist[currentIndex].cover}
        style={[styles.cover, { transform: [{ rotate }] }]}
      />

      <View style={styles.infoBox}>
        <Text style={styles.musicTitle}>{playlist[currentIndex].title}</Text>
        <Text style={styles.artist}>{playlist[currentIndex].artist}</Text>
      </View>

      {/* Ações extras: Favoritar e Mostrar lista */}
      <View style={styles.topActions}>
        <TouchableOpacity style={styles.favBtn} onPress={toggleFavoriteCurrent} activeOpacity={0.85}>
          <Heart size={20} color={isCurrentFav ? '#ef4444' : '#C4B5FD'} weight={isCurrentFav ? 'fill' : 'regular'} />
          <Text style={[styles.favText, isCurrentFav && { color: '#ef4444' }]}>
            {isCurrentFav ? 'Favorito' : 'Adicionar aos favoritos'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.listBtn} onPress={() => setShowList((s) => !s)} activeOpacity={0.85}>
          <ListBullets size={20} color="#0F172A" weight="fill" />
          <Text style={styles.listText}>{showList ? 'Ocultar músicas' : 'Mostrar músicas'}</Text>
        </TouchableOpacity>
      </View>

      {/* Barra de progresso */}
      <Slider
        style={styles.slider}
        minimumValue={0}
        maximumValue={duration}
        value={position}
        onSlidingComplete={onSeek}
        minimumTrackTintColor="#C4B5FD"
        maximumTrackTintColor="#404040"
        thumbTintColor="#C4B5FD"
      />

      <View style={styles.timeBox}>
        <Text style={styles.timeText}>{formatTime(position)}</Text>
        <Text style={styles.timeText}>{formatTime(duration)}</Text>
      </View>

      <View style={styles.controls}>
        <TouchableOpacity onPress={handlePrev}>
          <SkipBack size={36} color="#C4B5FD" weight="fill" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.playButton} onPress={playPause} activeOpacity={0.8}>
          {isPlaying ? (
            <Pause size={48} color="#fff" weight="fill" />
          ) : (
            <Play size={48} color="#fff" weight="fill" />
          )}
        </TouchableOpacity>

        <TouchableOpacity onPress={handleNext}>
          <SkipForward size={36} color="#C4B5FD" weight="fill" />
        </TouchableOpacity>
      </View>

      {/* Lista de músicas (mostra/oculta) */}
      {showList && (
        <View style={styles.listContainer}>
          <FlatList
            data={playlist}
            keyExtractor={(_, i) => `trk-${i}`}
            ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
            renderItem={({ item, index }) => {
              const active = index === currentIndex;
              const fav = favorites.has(index);
              return (
                <TouchableOpacity
                  onPress={() => handleSelect(index)}
                  style={[styles.listItem, active && styles.listItemActive]}
                  activeOpacity={0.9}
                >
                  <Text numberOfLines={1} style={[styles.listItemText, active && styles.listItemTextActive]}>
                    {index + 1}. {item.title} — {item.artist}
                  </Text>
                  {fav && <Heart size={16} color="#ef4444" weight="fill" />}
                </TouchableOpacity>
              );
            }}
          />
        </View>
      )}
    </View>
  );
}

// 🎨 Estilos
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0E0E0E',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  header: {
    color: '#B3B3B3',
    fontSize: 22,
    marginBottom: 20,
    fontWeight: '600',
  },
  cover: {
    width: 220,
    height: 220,
    borderRadius: 110,
    borderWidth: 3,
    borderColor: '#C4B5FD',
    marginBottom: 20,
  },
  infoBox: {
    alignItems: 'center',
    marginBottom: 10,
  },
  musicTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },
  artist: {
    color: '#B3B3B3',
    fontSize: 16,
    marginTop: 5,
  },

  topActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 8,
    marginBottom: 12,
  },
  favBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderColor: '#C4B5FD',
    borderWidth: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 10,
    backgroundColor: 'rgba(196,181,253,0.12)',
  },
  favText: { color: '#C4B5FD', fontWeight: '700' },

  listBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 10,
    backgroundColor: '#C4B5FD',
  },
  listText: { color: '#0F172A', fontWeight: '800' },

  slider: {
    width: '90%',
    height: 40,
    marginVertical: 10,
  },
  timeBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '90%',
    marginBottom: 12,
  },
  timeText: {
    color: '#B3B3B3',
    fontSize: 14,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 25,
    marginBottom: 12,
  },
  playButton: {
    backgroundColor: '#C4B5FD',
    width: 90,
    height: 90,
    borderRadius: 45,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#C4B5FD',
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 8,
  },

  // Lista de músicas
  listContainer: {
    width: '100%',
    maxHeight: 220,
    marginTop: 8,
    backgroundColor: '#111114',
    borderRadius: 12,
    padding: 12,
  },
  listItem: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: '#1a1a22',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  listItemActive: {
    backgroundColor: '#2a2740',
    borderWidth: 1,
    borderColor: '#C4B5FD',
  },
  listItemText: { color: '#E5E7EB', fontWeight: '600' },
  listItemTextActive: { color: '#ffffff' },
});
