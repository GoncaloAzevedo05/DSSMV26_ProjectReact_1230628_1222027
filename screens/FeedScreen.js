import React, { Component } from 'react';
import { View, Text, Button, FlatList, ActivityIndicator } from 'react-native';
import AppContext from '../context/AppContext';
import { fetchReviewsStarted } from '../context/Actions';
import { fetchReviews } from '../services/ReviewsService';
import ReviewCard from '../components/ReviewCard';

class FeedScreen extends Component {
  static contextType = AppContext;

  componentDidMount() {
    this.lastUser = this.context.state.user;
    if (this.lastUser) {
      this.loadReviews();
    }
  }

  componentDidUpdate() {
    const { user } = this.context.state;
    if (user !== this.lastUser) {
      this.lastUser = user;
      if (user) {
        this.loadReviews();
      }
    }
  }

  loadReviews = () => {
    const { dispatch } = this.context;
    dispatch(fetchReviewsStarted());
    fetchReviews(dispatch);
  };

  render() {
    const { user, reviews } = this.context.state;
    const { loading, error, data } = reviews;
    const center = { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 };

    if (!user) {
      return (
        <View style={center}>
          <Text>Inicia sessão no separador Conta para ver o feed.</Text>
        </View>
      );
    }
    if (loading) {
      return <View style={center}><ActivityIndicator size="large" /></View>;
    }
    if (error !== null) {
      return (
        <View style={center}>
          <Text>{error}</Text>
          <Button title="Tentar de novo" onPress={this.loadReviews} />
        </View>
      );
    }
    if (data.length === 0) {
      return (
        <View style={center}>
          <Text>Ainda não há críticas.</Text>
        </View>
      );
    }
    return (
      <FlatList
        data={data}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <ReviewCard review={item} />}
        contentContainerStyle={{ padding: 12 }}
      />
    );
  }
}

export default FeedScreen;
