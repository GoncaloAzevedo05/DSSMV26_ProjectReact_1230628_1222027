import React from 'react';
import { View, Text, Button, TouchableOpacity } from 'react-native';

const UserCard = ({ person, isFollowing, onToggleFollow, onPressProfile }) => (
  <View
    style={{
      padding: 12,
      marginVertical: 6,
      borderWidth: 1,
      borderRadius: 8,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    }}
  >
    <TouchableOpacity
      onPress={onPressProfile}
      style={{ flex: 1, paddingRight: 8 }}
    >
      <Text style={{ fontWeight: 'bold' }}>@{person.username}</Text>
      <Text>{person.bio}</Text>
    </TouchableOpacity>
    <Button
      title={isFollowing ? 'A seguir' : 'Seguir'}
      color={isFollowing ? 'gray' : undefined}
      onPress={onToggleFollow}
    />
  </View>
);

export default UserCard;
