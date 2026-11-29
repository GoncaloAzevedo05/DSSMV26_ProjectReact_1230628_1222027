import { fetchReviewsSuccess, fetchReviewsFailure } from '../context/Actions';
import { makeMockRequest } from './MockAPI';
import { MOCK_REVIEWS } from './MockData';

export function fetchReviews(dispatch) {
  const success = result => dispatch(fetchReviewsSuccess(result));
  const failure = message => dispatch(fetchReviewsFailure(message));
  makeMockRequest(MOCK_REVIEWS, success, failure);
}
