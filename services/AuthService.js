import { supabase } from './Supabase';
import { login, logout, authFailure, authReady } from '../context/Actions';

const toUser = u => ({
  id: u.id,
  email: u.email,
  username: (u.user_metadata && u.user_metadata.username) || u.email,
});

export function signIn(email, password, dispatch) {
  const success = user => dispatch(login(user));
  const failure = message => dispatch(authFailure(message));

  supabase.auth
    .signInWithPassword({ email, password })
    .then(({ data, error }) => {
      if (error) throw error;
      success(toUser(data.user));
    })
    .catch(e => failure(e.message));
}

export function signUp(email, password, username, dispatch) {
  const success = user => dispatch(login(user));
  const failure = message => dispatch(authFailure(message));

  supabase.auth
    .signUp({ email, password, options: { data: { username } } })
    .then(({ data, error }) => {
      if (error) throw error;
      if (!data.session) {
        throw new Error('Conta criada. Confirma o email antes de entrar.');
      }
      success(toUser(data.user));
    })
    .catch(e => failure(e.message));
}

export function signOut(dispatch) {
  supabase.auth.signOut().finally(() => dispatch(logout()));
}

export function restoreSession(dispatch) {
  supabase.auth
    .getSession()
    .then(({ data }) => {
      if (data.session) dispatch(login(toUser(data.session.user)));
    })
    .finally(() => dispatch(authReady()));
}
