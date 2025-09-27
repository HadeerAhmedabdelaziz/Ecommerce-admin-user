import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Router } from '@angular/router';
import { Actions, ofType } from '@ngrx/effects';
import * as AuthActions from '../store/auth.actions';
import { AuthState } from '../store/auth.reducer';

@Component({
  selector: 'app-login',
  standalone:false,
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  loading = false;
  error: string | null = null;

  // Correct inject usage
  private store = inject(Store) as Store<AuthState>;
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private actions$ = inject(Actions);

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });

    // متابعة نجاح أو فشل login
    this.actions$.pipe(ofType(AuthActions.loginSuccess)).subscribe(({ user }) => {
      this.loading = false;
      if (user.role === 'admin') {
        this.router.navigate(['/admin']);
      } else {
        this.router.navigate(['/customer']);
      }
    });

    this.actions$.pipe(ofType(AuthActions.loginFailure)).subscribe(({ error }) => {
      this.loading = false;
      this.error = error.message || 'حدث خطأ أثناء تسجيل الدخول';
    });
  }

  onSubmit(): void {
    if (this.loginForm.invalid) return;

    const { username, password } = this.loginForm.value;
    this.loading = true;
    this.error = null;

    this.store.dispatch(AuthActions.login({ username, password }));
  }
}
