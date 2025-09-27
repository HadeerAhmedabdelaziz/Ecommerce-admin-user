import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { AuthService } from '../services/auth.service';
import * as AuthActions from './auth.actions';
import { catchError, map, mergeMap, of } from 'rxjs';
import { User } from '../models/user.model';

@Injectable()
export class AuthEffects {
  private actions$ = inject(Actions);
  private authService = inject(AuthService);

  login$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.login),
      mergeMap(({ username, password }) =>
        this.authService.login(username, password).pipe(
          map(response => {
            // هنا نفصل token عن user
            const { token, ...user } = response;
            return AuthActions.loginSuccess({
              user,   // من نوع User فقط
              token: token || '' // نتأكد إنه string
            });
          }),
          catchError(error => of(AuthActions.loginFailure({ error })))
        )
      )
    )
  );

  logout$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(AuthActions.logout),
        map(() => {
          localStorage.removeItem('token');
        })
      ),
    { dispatch: false }
  );
}

/////////////////////////////////////////////////////////////////////////////////////////////////////////
/* import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { AuthService } from '../services/auth.service';
import * as AuthActions from './auth.actions';
import { catchError, map, mergeMap, of } from 'rxjs';
import { User } from '../models/user.model';

@Injectable()
export class AuthEffects {
  constructor(
    private actions$: Actions,
    private authService: AuthService
  ) {}

  login$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.login),
      mergeMap(({ username, password }) =>
        this.authService.login(username, password).pipe(
          map((response: any) => {
            // نفصل الـ token عن باقي بيانات الـ user
            const { token, ...userData } = response;

            return AuthActions.loginSuccess({
              user: userData as User,   // من نوع User
              token: token ?? ''        // نتأكد أنه string
            });
          }),
          catchError(error =>
            of(AuthActions.loginFailure({ error }))
          )
        )
      )
    )
  );

  logout$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(AuthActions.logout),
        map(() => {
          localStorage.removeItem('token');
        })
      ),
    { dispatch: false }
  );
}

 */
