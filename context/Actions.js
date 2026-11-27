export const LOGIN = 'LOGIN';
export const LOGOUT = 'LOGOUT';
export const ADD_ALBUM = 'ADD_ALBUM';
export const REMOVE_ALBUM = 'REMOVE_ALBUM';


export const login = user => ({
  type: LOGIN,
  payload: { user },
});

export const logout = () => ({
  type: LOGOUT,
});

export const addAlbum = title => ({
  type: ADD_ALBUM,
  payload: {title},
});

export const removeAlbum = id => ({
  type: REMOVE_ALBUM,
  payload: {id},
})
