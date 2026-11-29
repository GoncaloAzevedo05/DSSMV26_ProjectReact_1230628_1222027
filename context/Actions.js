export const LOGIN = 'LOGIN';
export const LOGOUT = 'LOGOUT';
export const FETCH_REVIEWS_STARTED = 'FETCH_REVIEWS_STARTED';
export const FETCH_REVIEWS_SUCCESS = 'FETCH_REVIEWS_SUCCESS';
export const FETCH_REVIEWS_FAILURE = 'FETCH_REVIEWS_FAILURE';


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
