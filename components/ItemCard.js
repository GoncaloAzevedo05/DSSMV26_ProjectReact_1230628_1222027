import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

const ItemCard = ({ item, onPress }) => (
  <TouchableOpacity
    onPress={onPress}
    style={{ padding: 12, marginVertical: 6, borderWidth: 1, borderRadius: 8 }}
  >
    <Text style={{ fontWeight: 'bold' }}>{item.title}</Text>
    <Text>
      {item.itemType} · {item.creator} {item.year ? `(${item.year})` : ''}
    </Text>
  </TouchableOpacity>
);

export default ItemCard;
