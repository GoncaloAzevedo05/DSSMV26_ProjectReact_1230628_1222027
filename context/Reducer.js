import { LOGIN, LOGOUT, ADD_ALBUM, REMOVE_ALBUM } from './Actions';

export const initialState = {
  user: null,
  reviews: [],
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
        user: action.payload.user
      };
    case LOGOUT:
      return {
        ...initialState
      };
    case ADD_ALBUM:
      return {
        ...state,
        toListen: [
          ...state.toListen,
          { id: Date.now().toString(), title: action.payload.title }
        ],
      };
    case REMOVE_ALBUM:
      return {
        ...state,
        toListen: state.toListen.filter(item => item.id !== action.payload.id),
      };
    default:
      return state;
  }
};

export default reducer;
