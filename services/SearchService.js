import { searchItemsSuccess, searchItemsFailure } from '../context/Actions';
import { makeMockRequest } from './MockAPI';
import { MOCK_ITEMS } from './MockData';

export function searchItems(dispatch, query) {
  const filtered = MOCK_ITEMS.filter(
    item =>
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.creator.toLowerCase().includes(query.toLowerCase()),
  );
  const success = result => dispatch(searchItemsSuccess(result));
  const failure = message => dispatch(searchItemsFailure(message));
  makeMockRequest(filtered, success, failure);
}
