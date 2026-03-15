import { Component, inject, signal } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { AuthService } from '../../services/auth.service';

// Custom validator: password match
const passwordMatchValidator: ValidatorFn = (group: AbstractControl): ValidationErrors | null => {
  const password = group.get('password')?.value;
  const confirm = group.get('confirmPassword')?.value;
  return password && confirm && password !== confirm ? { passwordMismatch: true } : null;
};

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    RouterLink,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatSnackBarModule
  ],
  template: `
    <div class="auth-wrapper">
      <mat-card class="auth-card">

        <!-- Header -->
        <div class="auth-header">
          <mat-icon class="logo-icon">person_add</mat-icon>
          <h1>สมัครสมาชิก</h1>
          <p>สร้างบัญชีผู้ใช้งานใหม่</p>
          <div class="page-id">IT 02-2</div>
        </div>

        <!-- Body -->
        <div class="auth-body">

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
              <input matInput formControlName="username" autocomplete="username" placeholder="ตั้งแต่ 3 ตัวอักษร">
              @if (form.get('username')?.hasError('required') && form.get('username')?.touched) {
                <mat-error>กรุณากรอก Username</mat-error>
              }
              @if (form.get('username')?.hasError('minlength') && form.get('username')?.touched) {
                <mat-error>Username ต้องมีอย่างน้อย 3 ตัวอักษร</mat-error>
              }
            </mat-form-field>

            <mat-form-field appearance="outline">
              <mat-label>Password</mat-label>
              <mat-icon matPrefix>lock_outline</mat-icon>
              <input matInput
                     formControlName="password"
                     [type]="showPassword() ? 'text' : 'password'"
                     autocomplete="new-password"
                     placeholder="อย่างน้อย 6 ตัวอักษร">
              <button mat-icon-button matSuffix type="button"
                      (click)="showPassword.set(!showPassword())">
                <mat-icon>{{ showPassword() ? 'visibility_off' : 'visibility' }}</mat-icon>
              </button>
              @if (form.get('password')?.hasError('required') && form.get('password')?.touched) {
                <mat-error>กรุณากรอก Password</mat-error>
              }
              @if (form.get('password')?.hasError('minlength') && form.get('password')?.touched) {
                <mat-error>Password ต้องมีอย่างน้อย 6 ตัวอักษร</mat-error>
              }
            </mat-form-field>

            <mat-form-field appearance="outline">
              <mat-label>Confirm Password</mat-label>
              <mat-icon matPrefix>lock</mat-icon>
              <input matInput
                     formControlName="confirmPassword"
                     [type]="showConfirm() ? 'text' : 'password'"
                     autocomplete="new-password"
                     placeholder="ยืนยัน Password อีกครั้ง">
              <button mat-icon-button matSuffix type="button"
                      (click)="showConfirm.set(!showConfirm())">
                <mat-icon>{{ showConfirm() ? 'visibility_off' : 'visibility' }}</mat-icon>
              </button>
              @if (form.get('confirmPassword')?.hasError('required') && form.get('confirmPassword')?.touched) {
                <mat-error>กรุณายืนยัน Password</mat-error>
              }
              @if (form.hasError('passwordMismatch') && form.get('confirmPassword')?.touched) {
                <mat-error>Password ไม่ตรงกัน</mat-error>
              }
            </mat-form-field>

            <button mat-raised-button color="primary"
                    class="submit-btn"
                    type="submit"
                    [disabled]="loading()">
              @if (loading()) {
                <mat-spinner diameter="20" />
              } @else {
                สมัครสมาชิก
              }
            </button>
          </form>

          <div class="divider-text">มีบัญชีแล้ว?</div>

          <button mat-stroked-button color="primary"
                  class="link-btn"
                  routerLink="/login">
            ลงชื่อเข้าใช้งาน
          </button>
        </div>
      </mat-card>
    </div>
  `
})
export class RegisterComponent {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly snackBar = inject(MatSnackBar);

  form = this.fb.group({
    username: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(50)]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    confirmPassword: ['', Validators.required]
  }, { validators: passwordMatchValidator });

  loading = signal(false);
  errorMsg = signal('');
  showPassword = signal(false);
  showConfirm = signal(false);

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.errorMsg.set('');

    const { username, password, confirmPassword } = this.form.value;

    this.authService.register({
      username: username!,
      password: password!,
      confirmPassword: confirmPassword!
    }).subscribe({
      next: () => {
        this.loading.set(false);
        this.snackBar.open('สมัครสมาชิกสำเร็จ! กรุณาเข้าสู่ระบบ', 'ปิด', {
          duration: 3000,
          panelClass: ['success-snack']
        });
        this.router.navigate(['/login']);
      },
      error: err => {
        this.loading.set(false);
        this.errorMsg.set(err.error?.error ?? 'เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง');
      }
    });
  }
}
