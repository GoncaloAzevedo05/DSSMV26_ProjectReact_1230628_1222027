import React, { Component } from 'react';
import { View, Text, Button } from 'react-native';
import { Consumer } from '../context/AppContext';
import { login, logout } from '../context/Actions';

class HomeScreen extends Component {

  render() {
    return (
      <Consumer>
        {context => {
          const { state, dispatch } = context;
          const { user } = state;
          console.log(
            'HomeScreen: render: user:' + (user ? user.username : 'null'),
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
              <Text>AlbumLog</Text>
              <Text>{user ? 'Olá, ' + user.username : 'Sem sessão'}</Text>
              {user ? (
                <View
                  style={{ width: '100%', alignItems: 'center', marginTop: 10 }}
                >
                  <Button title="Logout" onPress={() => dispatch(logout())} />
                  <View style={{ height: 10 }} />{' '}
                  <Button
                    title="Albuns Collection"
                    onPress={() =>
                      this.props.navigation.navigate('ToListenScreen')
                    }
                  />
                </View>
              ) : (
                <Button
                  title="Login"
                  onPress={() =>
                    dispatch(login({ id: '1', username: 'Gonçalo' }))
                  }
                />
              )}
            </View>
          );
        }}
      </Consumer>
    );
  }
}

export default HomeScreen;
