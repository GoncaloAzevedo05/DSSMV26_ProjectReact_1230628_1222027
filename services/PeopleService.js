import { fetchPeopleSuccess, fetchPeopleFailure } from '../context/Actions';
import { makeMockRequest } from './MockAPI';
import { MOCK_PEOPLE } from './MockData';

export function fetchPeople(dispatch) {
  const success = result => dispatch(fetchPeopleSuccess(result));
  const failure = message => dispatch(fetchPeopleFailure(message));
  makeMockRequest(MOCK_PEOPLE, success, failure);
}
