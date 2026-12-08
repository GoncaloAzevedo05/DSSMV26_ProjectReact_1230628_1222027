import React, { Component } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import AppContext from '../context/AppContext';
import { searchItemsStarted } from '../context/Actions';
import { searchItems } from '../services/SearchService';
import ItemCard from '../components/ItemCard';

class ExploreScreen extends Component {
  static contextType = AppContext;
  state = { query: '' };

  handleSearch = () => {
    const { query } = this.state;
    if (query.trim() === '') return;
    const { dispatch } = this.context;
    dispatch(searchItemsStarted());
    searchItems(dispatch, query.trim());
  };
  render() {
    const { user, search } = this.context.state;
    const { loading, error, data } = search;
    const center = {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 20,
    };

    if (!user) {
      return (
        <View style={center}>
          <Text>Inicia sessão no separador Conta.</Text>
        </View>
      );
    }

    return (
      <View style={{ flex: 1, padding: 12 }}>
        <View style={{ flexDirection: 'row', marginBottom: 10 }}>
          <TextInput
            style={{
              flex: 1,
              borderWidth: 1,
              borderRadius: 5,
              padding: 8,
              marginRight: 8,
            }}
            placeholder="Pesquisar álbum ou artista..."
            placeholderTextColor="#666"
            value={this.state.query}
            onChangeText={t => this.setState({ query: t })}
          />
          <Button title="Pesquisar" onPress={this.handleSearch} />
        </View>

        {loading && (
          <View style={center}>
            <ActivityIndicator size="large" />
          </View>
        )}

        {!loading && error !== null && (
          <View style={center}>
            <Text>{error}</Text>
            <Button title="Tentar de novo" onPress={this.handleSearch} />
          </View>
        )}

        {!loading && error === null && data.length === 0 && (
          <View style={center}>
            <Text>Sem resultados. Pesquisa por um título ou artista.</Text>
          </View>
        )}

        {!loading && error === null && data.length > 0 && (
          <FlatList
            data={data}
            keyExtractor={item => item.id}
            renderItem={({ item }) => (
              <ItemCard
                item={item}
                onPress={() =>
                  this.props.navigation.navigate('ItemDetail', { item })
                }
              />
            )}
          />
        )}
      </View>
    );
  }
}

export default ExploreScreen;
