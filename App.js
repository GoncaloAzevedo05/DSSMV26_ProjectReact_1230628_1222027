import React, { Component } from 'react';
import AppProvider from './context/AppProvider';
import HomeScreen from './screens/HomeScreen';
import StackNavigator from './navigation/StackNavigator';

class App extends Component {
  render() {
    return (
      <AppProvider>
        <StackNavigator />
      </AppProvider>
    );
  }
}

export default App;
