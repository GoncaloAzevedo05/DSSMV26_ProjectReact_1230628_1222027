import React, { Component } from 'react';
import { View, Text, Button, TextInput } from 'react-native';
import { Consumer } from '../context/AppContext';
import { login, logout } from '../context/Actions';

class AccountScreen extends Component {
  state = { mode: 'login', username: '' }; 

  render() {
    return (
      <Consumer>
        {context => {
          const { state, dispatch } = context;
          const { user } = state;
          const { mode, username } = this.state;

          if (user) {
            return (
              <View
                style={{
                  flex: 1,
                  justifyContent: 'center',
                  alignItems: 'center',
                  padding: 20,
                }}
              >
                <Text>Sessão iniciada como</Text>
                <Text style={{ fontSize: 22, marginVertical: 10 }}>
                  {user.username}
                </Text>
                <Button title="Logout" color="red" onPress={() => dispatch(logout())} />
              </View>
            );
          }

          return (
            <View
              style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
                padding: 20,
              }}
            >
              <Text style={{ fontSize: 22, marginBottom: 10 }}>
                {mode === 'login' ? 'Login' : 'Criar conta'}
              </Text>
              <TextInput
                style={{
                  width: '80%',
                  borderWidth: 1,
                  borderRadius: 5,
                  padding: 8,
                  marginBottom: 10,
                }}
                placeholder="Nome de utilizador"
                value={username}
                onChangeText={t => this.setState({ username: t })}
              />
              <Button title={mode === 'login' ? 'Entrar' : 'Registar'} onPress={() => { if (username.trim() === '') return;dispatch(login({ id: '1', username: username.trim() }));}} />
              <View style={{ height: 10 }} />
              <Button title={mode === 'login' ? 'Ainda não tenho conta' : 'Já tenho conta'} onPress={() => this.setState({ mode: mode === 'login' ? 'register' : 'login', })} />
            </View>
          );
        }}
      </Consumer>
    );
  }
}

export default AccountScreen;
