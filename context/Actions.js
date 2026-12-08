export const LOGIN = 'LOGIN';
export const LOGOUT = 'LOGOUT';
export const FETCH_REVIEWS_STARTED = 'FETCH_REVIEWS_STARTED';
export const FETCH_REVIEWS_SUCCESS = 'FETCH_REVIEWS_SUCCESS';
export const FETCH_REVIEWS_FAILURE = 'FETCH_REVIEWS_FAILURE';

export const SEARCH_ITEMS_STARTED = 'SEARCH_ITEMS_STARTED';
export const SEARCH_ITEMS_SUCCESS = 'SEARCH_ITEMS_SUCCESS';
export const SEARCH_ITEMS_FAILURE = 'SEARCH_ITEMS_FAILURE';

export const FETCH_PEOPLE_STARTED = 'FETCH_PEOPLE_STARTED';
export const FETCH_PEOPLE_SUCCESS = 'FETCH_PEOPLE_SUCCESS';
export const FETCH_PEOPLE_FAILURE = 'FETCH_PEOPLE_FAILURE';
export const TOGGLE_FOLLOW = 'TOGGLE_FOLLOW';

export const login = user => ({
  type: LOGIN,
  payload: { user },
});

export const logout = () => ({
  type: LOGOUT,
});

export const fetchReviewsStarted = () => ({
  type: FETCH_REVIEWS_STARTED,
});

export const fetchReviewsSuccess = reviews => ({
  type: FETCH_REVIEWS_SUCCESS,
  payload: { data: reviews },
});

export const fetchReviewsFailure = error => ({
  type: FETCH_REVIEWS_FAILURE,
  payload: { error },
});

// Search
export const searchItemsStarted = () => ({
  type: SEARCH_ITEMS_STARTED,
});

export const searchItemsSuccess = items => ({
  type: SEARCH_ITEMS_SUCCESS,
  payload: { data: items },
});

export const searchItemsFailure = error => ({
  type: SEARCH_ITEMS_FAILURE,
  payload: { error },
});

// Pessoas
export const fetchPeopleStarted = () => ({
  type: FETCH_PEOPLE_STARTED,
});

export const fetchPeopleSuccess = people => ({
  type: FETCH_PEOPLE_SUCCESS,
  payload: { data: people },
});

export const fetchPeopleFailure = error => ({
  type: FETCH_PEOPLE_FAILURE,
  payload: { error },
});

export const toggleFollow = username => ({
  type: TOGGLE_FOLLOW,
  payload: { username },
});
