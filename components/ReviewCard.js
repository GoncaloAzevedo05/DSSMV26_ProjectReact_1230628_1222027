import React from 'react';
import { View, Text } from 'react-native';

const ReviewCard = ({ review }) => (
  <View
    style={{ padding: 12, marginVertical: 6, borderWidth: 1, borderRadius: 8 }}
  >
    <Text style={{ fontWeight: 'bold' }}>{review.title}</Text>
    <Text>
      {review.itemType} · {review.creator}
    </Text>
    <Text style={{ fontSize: 18 }}>
      {'★'.repeat(review.rating) + '☆'.repeat(5 - review.rating)}
    </Text>
    <Text>{review.text}</Text>
    <Text style={{ marginTop: 4 }}>
      @{review.username} · {review.likes} likes
    </Text>
  </View>
);

export default ReviewCard;
