import React, { Component } from 'react';
import { View, Text, Button, TextInput, StyleSheet, FlatList } from 'react-native';
import { Consumer } from '../context/AppContext';
import { addAlbum, removeAlbum } from '../context/Actions';

class ToListenScreen extends Component {
  state = { text: '' };

  render() {
    return (
      <Consumer>
        {context => {
          const { state, dispatch } = context;
          const { toListen } = state;
          const { user } = state;
          console.log(
            'ToListenAlbunsScreen: render: user:' +
              (user ? user.username : 'null'),
          );
          return (
            <View
              style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
                padding: 20,
              }}
            >
              <Text>Albums Collection</Text>
              <Text style={styles.counter}>
                Total de álbuns: {toListen.length}
              </Text>

              <TextInput
                style={styles.input}
                placeholder="..."
                value={this.state.text}
                onChangeText={text => this.setState({ text })}
              />
              <Button
                title="Add"
                onPress={() => {
                  if (this.state.text.trim() === '') return;
                  dispatch(addAlbum(this.state.text));
                  this.setState({ text: '' });
                }}
              />
              <FlatList
                data={toListen}
                keyExtractor={item => item.id}
                renderItem={({ item }) => (
                  <View style={styles.albumItem}>
                    <Text style={styles.albumText}>{item.title}</Text>
                    <Button
                      title="Remover"
                      color="red"
                      onPress={() => dispatch(removeAlbum(item.id))}
                    />
                  </View>
                )}
                style={styles.list}
              />
            </View>
          );
        }}
      </Consumer>
    );
  }
}

const styles = StyleSheet.create({
  input: {},
  counter: { fontSize: 16, marginVertical: 10 },
  list: { width: '100%' },
  albumItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  albumText: { fontSize: 16 },
});

export default ToListenScreen;
