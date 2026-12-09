import React, { Component } from 'react';
import { View, Text, Button, TextInput, ActivityIndicator } from 'react-native';
import { Consumer } from '../context/AppContext';
import { authStarted } from '../context/Actions';
import { signIn, signUp, signOut } from '../services/AuthService';

class AccountScreen extends Component {
  state = { mode: 'login', email: '', password: '', username: '' };

  submit = dispatch => {
    const { mode, email, password, username } = this.state;
    if (email.trim() === '' || password === '') return;
    if (mode === 'register' && username.trim() === '') return;
    dispatch(authStarted());
    if (mode === 'login') {
      signIn(email.trim(), password, dispatch);
    } else {
      signUp(email.trim(), password, username.trim(), dispatch);
    }
  };

  render() {
    const box = {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 20,
    };
    const input = {
      width: '80%',
      borderWidth: 1,
      borderRadius: 5,
      padding: 8,
      marginBottom: 10,
    };

    return (
      <Consumer>
        {context => {
          const { state, dispatch } = context;
          const { user, auth } = state;
          const { mode, email, password, username } = this.state;

          if (auth.initializing || auth.loading) {
            return (
              <View style={box}>
                <ActivityIndicator size="large" />
              </View>
            );
          }

          if (user) {
            return (
              <View style={box}>
                <Text>Sessão iniciada como</Text>
                <Text style={{ fontSize: 22, marginVertical: 10 }}>
                  {user.username}
                </Text>
                <Text style={{ marginBottom: 20 }}>{user.email}</Text>
                <Button
                  title="Logout"
                  color="red"
                  onPress={() => signOut(dispatch)}
                />
              </View>
            );
          }

          return (
            <View style={box}>
              <Text style={{ fontSize: 22, marginBottom: 10 }}>
                {mode === 'login' ? 'Login' : 'Criar conta'}
              </Text>
              {mode === 'register' && (
                <TextInput
                  style={input}
                  placeholder="Nome de utilizador"
                  autoCapitalize="none"
                  value={username}
                  onChangeText={t => this.setState({ username: t })}
                />
              )}
              <TextInput
                style={input}
                placeholder="Email"
                autoCapitalize="none"
                keyboardType="email-address"
                value={email}
                onChangeText={t => this.setState({ email: t })}
              />
              <TextInput
                style={input}
                placeholder="Password (mín. 6)"
                secureTextEntry
                value={password}
                onChangeText={t => this.setState({ password: t })}
              />
              {auth.error !== null && (
                <Text style={{ color: 'red', marginBottom: 10 }}>
                  {auth.error}
                </Text>
              )}
              <Button
                title={mode === 'login' ? 'Entrar' : 'Registar'}
                onPress={() => this.submit(dispatch)}
              />
              <View style={{ height: 10 }} />
              <Button
                title={
                  mode === 'login' ? 'Ainda não tenho conta' : 'Já tenho conta'
                }
                onPress={() =>
                  this.setState({
                    mode: mode === 'login' ? 'register' : 'login',
                  })
                }
              />
            </View>
          );
        }}
      </Consumer>
    );
  }
}

export default AccountScreen;
