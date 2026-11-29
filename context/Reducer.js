import {LOGIN, LOGOUT, FETCH_REVIEWS_STARTED, FETCH_REVIEWS_SUCCESS, FETCH_REVIEWS_FAILURE, } from './Actions';

export const initialState = {
  user: null,
  reviews: { loading: false, error: null, data: [] },
  lists: [],
  feed: [],
  following: [],
  toListen: [],
};

const reducer = (state, action) => {
  switch (action.type) {
    case LOGIN:
      return {
        ...state,
        user: action.payload.user,
      };
    case LOGOUT:
      return {
        ...initialState,
      };
    case FETCH_REVIEWS_STARTED:
      return {
        ...state,
        reviews: { ...state.reviews, loading: true, error: null },
      };
    case FETCH_REVIEWS_SUCCESS:
      return {
        ...state,
        reviews: {
          loading: false,
          error: null,
          data: [...action.payload.data],
        },
      };
    case FETCH_REVIEWS_FAILURE:
      return {
        ...state,
        reviews: {
          ...state.reviews,
          loading: false,
          error: action.payload.error,
        },
      };
    default:
      return state;
  }
};

export default reducer;
