import { supabase } from '../services/supabase';
import { reviewAdded } from './Actions';

export const createReview =
  (dispatch, { album, rating, text, userId }) =>
  async () => {
    const { data, error } = await supabase
      .from('reviews')
      .insert({
        user_id: userId,
        album_mbid: album.id,
        artist_mbid: album.artistId,
        album_title: album.title,
        artist_name: album.artistName,
        rating,
        text,
      })
      .select()
      .single();
    if (error) throw error;
    dispatch(reviewAdded(data));
  };
