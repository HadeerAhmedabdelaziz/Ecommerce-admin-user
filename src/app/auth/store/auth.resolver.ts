// auth.resolver.ts
import { inject } from '@angular/core';
import { ResolveFn, Router, ActivatedRouteSnapshot } from '@angular/router';
import { Store } from '@ngrx/store';
import { filter, first, switchMap, tap } from 'rxjs/operators';
import { of } from 'rxjs';
import { AuthState } from './auth.reducer';
import { selectIsLoggedIn, selectUserRole } from './auth.selectors';

export const AuthResolver: ResolveFn<any> = (route: ActivatedRouteSnapshot) => {
  const store = inject<Store<{ auth: AuthState }>>(Store);
  const router = inject(Router);

  return store.select(selectIsLoggedIn).pipe(
    tap(isLoggedIn => {
      if (!isLoggedIn) {
        router.navigate(['/auth/login']);
      }
    }),
    filter(isLoggedIn => isLoggedIn === true),
    first(),
    switchMap(() =>
      store.select(selectUserRole).pipe(
        tap(role => {
          const expectedRole = route.data['role'];
          if (expectedRole && role !== expectedRole) {
            // لو user admin وحاول يفتح customer → redirect
            router.navigate([`/${role}`]);
          }
        }),
        first()
      )
    )
  );
};
