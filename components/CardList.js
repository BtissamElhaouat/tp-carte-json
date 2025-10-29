import React, { useState } from 'react';
import { View, FlatList, TextInput, StyleSheet } from 'react-native';
import CardItem from './CardItem';
import cards from '../data/cards.json';

export function CardList() {
  const [search, setSearch] = useState('');

  // Filtrage des cartes selon le texte recherché
  const filtered = cards.filter(item =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  const renderItem = ({ item }) => (
    <CardItem
      title={item.title}
      description={item.description}
      image={item.image}
    />
  );

  return (
    <View style={styles.container}>
      {/* Barre de recherche */}
      <TextInput
        style={styles.search}
        placeholder="🔍 Rechercher une carte..."
        value={search}
        onChangeText={setSearch}
      />

      {/* Liste des cartes */}
      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 16 }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#9ec7d1ff' },
  search: {
    backgroundColor: '#d3eef1ff',
    margin: 16,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 16,
    elevation: 2, // petite ombre Android
  },
});
