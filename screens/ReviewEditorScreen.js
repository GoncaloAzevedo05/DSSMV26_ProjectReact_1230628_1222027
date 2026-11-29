import React, { Component } from 'react';
import { View, Text } from 'react-native';
import { Consumer } from '../context/AppContext';

class ReviewEditorScreen extends Component {
  render() {
    return (
      <Consumer>
        {context => {
          const { user } = context.state;
          if (!user) {
            return (
              <View
                style={{
                  flex: 1,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Text>Inicia sessão no separador Conta.</Text>
              </View>
            );
          }
          return (
            <View
              style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <Text>Feed (Por fazer)</Text>
            </View>
          );
        }}
      </Consumer>
    );
  }
}

export default ReviewEditorScreen;
