import React, { Component } from 'react';
import {
  View,
  Text,
  Button,
  FlatList,
  ActivityIndicator,
  TextInput,
} from 'react-native';
import AppContext from '../context/AppContext';
import { fetchPeopleStarted, toggleFollow } from '../context/Actions';
import { fetchPeople } from '../services/PeopleService';
import UserCard from '../components/UserCard';

class PeopleScreen extends Component {
  static contextType = AppContext;
  state = { filter: '' };

  componentDidMount() {
    this.lastUser = this.context.state.user;
    if (this.lastUser) {
      this.loadPeople();
    }
  }

  componentDidUpdate() {
    const { user } = this.context.state;
    if (user !== this.lastUser) {
      this.lastUser = user;
      if (user) {
        this.loadPeople();
      }
    }
  }

  loadPeople = () => {
    const { dispatch } = this.context;
    dispatch(fetchPeopleStarted());
    fetchPeople(dispatch);
  };
  render() {
    const { user, people, following } = this.context.state;
    const { dispatch } = this.context;
    const { loading, error, data } = people;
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
    if (loading) {
      return (
        <View style={center}>
          <ActivityIndicator size="large" />
        </View>
      );
    }
    if (error !== null) {
      return (
        <View style={center}>
          <Text>{error}</Text>
          <Button title="Tentar de novo" onPress={this.loadPeople} />
        </View>
      );
    }

    const visiblePeople = data.filter(
      p =>
        p.username !== user.username &&
        p.username.toLowerCase().includes(this.state.filter.toLowerCase()),
    );

    return (
      <View style={{ flex: 1, padding: 12 }}>
        <TextInput
          style={{
            borderWidth: 1,
            borderRadius: 5,
            padding: 8,
            marginBottom: 10,
          }}
          placeholder="Filtrar utilizadores..."
          placeholderTextColor="#666"
          value={this.state.filter}
          onChangeText={t => this.setState({ filter: t })}
        />

        {visiblePeople.length === 0 ? (
          <View style={center}>
            <Text>Nenhum utilizador encontrado.</Text>
          </View>
        ) : (
          <FlatList
            data={visiblePeople}
            keyExtractor={item => item.id}
            renderItem={({ item }) => (
              <UserCard
                person={item}
                isFollowing={following.includes(item.username)}
                onToggleFollow={() => dispatch(toggleFollow(item.username))}
                onPressProfile={() =>
                  this.props.navigation.navigate('UserProfile', {
                    person: item,
                  })
                }
              />
            )}
          />
        )}
      </View>
    );
  }
}

export default PeopleScreen;
