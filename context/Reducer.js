import {
  LOGIN,
  LOGOUT,
  FETCH_REVIEWS_STARTED,
  FETCH_REVIEWS_SUCCESS,
  FETCH_REVIEWS_FAILURE,
  SEARCH_ITEMS_STARTED,
  SEARCH_ITEMS_SUCCESS,
  SEARCH_ITEMS_FAILURE,
  FETCH_PEOPLE_STARTED,
  FETCH_PEOPLE_SUCCESS,
  FETCH_PEOPLE_FAILURE,
  TOGGLE_FOLLOW,
  AUTH_STARTED,
  AUTH_FAILURE,
  AUTH_READY,
} from './Actions';

export const initialState = {
  user: null,
  reviews: { loading: false, error: null, data: [] },
  search: { loading: false, error: null, data: [] },
  people: { loading: false, error: null, data: [] },
  lists: [],
  feed: [],
  following: [],
  toListen: [],
  auth: { loading: false, error: null, initializing: true },
};

const reducer = (state, action) => {
  switch (action.type) {
    case LOGIN:
      return {
        ...state,
        user: action.payload.user,
        auth: { ...state.auth, loading: false, error: null },
      };
    case LOGOUT:
      return {
        ...initialState,
        auth: { loading: false, error: null, initializing: false },
      };
    case AUTH_STARTED:
      return { ...state, auth: { ...state.auth, loading: true, error: null } };
    case AUTH_FAILURE:
      return {
        ...state,
        auth: { ...state.auth, loading: false, error: action.payload.error },
      };
    case AUTH_READY:
      return { ...state, auth: { ...state.auth, initializing: false } };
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
    //Search
    case SEARCH_ITEMS_STARTED:
      return {
        ...state,
        search: { ...state.search, loading: true, error: null },
      };
    case SEARCH_ITEMS_SUCCESS:
      return {
        ...state,
        search: {
          loading: false,
          error: null,
          data: [...action.payload.data],
        },
      };
    case SEARCH_ITEMS_FAILURE:
      return {
        ...state,
        search: {
          ...state.search,
          loading: false,
          error: action.payload.error,
        },
      };
      //Pessoas
    case FETCH_PEOPLE_STARTED:
      return {
        ...state,
        people: { ...state.people, loading: true, error: null },
      };
    case FETCH_PEOPLE_SUCCESS:
      return {
        ...state,
        people: {
          loading: false,
          error: null,
          data: [...action.payload.data],
        },
      };
    case FETCH_PEOPLE_FAILURE:
      return {
        ...state,
        people: {
          ...state.people,
          loading: false,
          error: action.payload.error,
        },
      };
    case TOGGLE_FOLLOW: {
      const target = action.payload.username;
      const isFollowing = state.following.includes(target);
      return {
        ...state,
        following: isFollowing
          ? state.following.filter(u => u !== target)
          : [...state.following, target],
      };
    }
    default:
      return state;
  }
};

export default reducer;
