import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    RouterLink,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule
  ],
  template: `
    <div class="auth-wrapper">
      <mat-card class="auth-card">

        <!-- Header -->
        <div class="auth-header">
          <mat-icon class="logo-icon">lock</mat-icon>
          <h1>ThaiBev Assessment</h1>
          <p>ลงชื่อเข้าใช้งาน</p>
          <div class="page-id">IT 02-1</div>
        </div>

        <!-- Body -->
        <div class="auth-body">

          <!-- Error banner -->
          @if (errorMsg()) {
            <div class="error-banner">
              <mat-icon>error_outline</mat-icon>
              <span>{{ errorMsg() }}</span>
            </div>
          }

          <form [formGroup]="form" (ngSubmit)="onSubmit()">

            <mat-form-field appearance="outline">
              <mat-label>Username</mat-label>
              <mat-icon matPrefix>person</mat-icon>
              <input matInput formControlName="username" autocomplete="username" placeholder="Enter username">
              @if (form.get('username')?.hasError('required') && form.get('username')?.touched) {
                <mat-error>กรุณากรอก Username</mat-error>
              }
            </mat-form-field>

            <mat-form-field appearance="outline">
              <mat-label>Password</mat-label>
              <mat-icon matPrefix>lock_outline</mat-icon>
              <input matInput
                     formControlName="password"
                     [type]="showPassword() ? 'text' : 'password'"
                     autocomplete="current-password"
                     placeholder="Enter password">
              <button mat-icon-button matSuffix type="button"
                      (click)="showPassword.set(!showPassword())">
                <mat-icon>{{ showPassword() ? 'visibility_off' : 'visibility' }}</mat-icon>
              </button>
              @if (form.get('password')?.hasError('required') && form.get('password')?.touched) {
                <mat-error>กรุณากรอก Password</mat-error>
              }
            </mat-form-field>

            <button mat-raised-button color="primary"
                    class="submit-btn"
                    type="submit"
                    [disabled]="loading()">
              @if (loading()) {
                <mat-spinner diameter="20" />
              } @else {
                ลงชื่อเข้าใช้งาน
              }
            </button>
          </form>

          <div class="divider-text">หรือ</div>

          <button mat-stroked-button color="primary"
                  class="link-btn"
                  routerLink="/register">
            สมัครสมาชิก
          </button>
        </div>
      </mat-card>
    </div>
  `,
  styles: [`
    mat-spinner { display: inline-block; }
  `]
})
export class LoginComponent {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  form = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required]
  });

  loading = signal(false);
  errorMsg = signal('');
  showPassword = signal(false);

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.errorMsg.set('');

    const { username, password } = this.form.value;

    this.authService.login({ username: username!, password: password! }).subscribe({
      next: () => {
        this.loading.set(false);
        this.router.navigate(['/dashboard']);
      },
      error: err => {
        this.loading.set(false);
        this.errorMsg.set(err.error?.error ?? 'เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง');
      }
    });
  }
}
