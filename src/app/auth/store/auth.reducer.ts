import { createReducer, on } from '@ngrx/store';
import * as AuthActions from './auth.actions';
import { User } from '../models/user.model';

export interface AuthState {
  user: User | null;
  token: string | null;
  isLoggedIn: boolean;
  error: any;
}

export const initialState: AuthState = {
  user: null,
  token: null,
  isLoggedIn: false,
  error: null
};

export const authReducer = createReducer(
  initialState,

  on(AuthActions.loginSuccess, (state, { user, token }) => ({
    ...state,
    user,
    token,
    isLoggedIn: true,
    error: null
  })),

  on(AuthActions.loginFailure, (state, { error }) => ({
    ...state,
    error,
    isLoggedIn: false,
    token: null,
    user: null
  })),

  on(AuthActions.logout, state => ({
    ...state,
    user: null,
    token: null,
    isLoggedIn: false,
    error: null
  }))
);
