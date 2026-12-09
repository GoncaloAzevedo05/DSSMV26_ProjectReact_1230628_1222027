import React, { Component } from 'react';
import { Provider } from './AppContext';
import reducer, { initialState } from './Reducer';
import { restoreSession } from '../services/AuthService';

class AppProvider extends Component {
  constructor(props) {
    super(props);
    this.state = { ...initialState };
  }

  dispatch = action => this.setState(state => reducer(state, action));

  render() {
    return (
      <Provider value={{ state: this.state, dispatch: this.dispatch }}>
        {this.props.children}
      </Provider>
    );
  }
  componentDidMount() {
    restoreSession(this.dispatch);
  }
}

export default AppProvider;
