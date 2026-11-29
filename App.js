import React, { Component } from 'react';
import AppProvider from './context/AppProvider';
import AppNavigator from './navigation/StackNavigator';

class App extends Component {
  render() {
    return (
      <AppProvider>
        <AppNavigator />
      </AppProvider>
    );
  }
}

export default App;
