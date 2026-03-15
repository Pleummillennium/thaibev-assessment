import { Component, OnInit, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatChipsModule } from '@angular/material/chips';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    DatePipe,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatDividerModule,
    MatProgressSpinnerModule,
    MatChipsModule
  ],
  template: `
    <div class="dashboard-wrapper">
      <!-- Top bar -->
      <div class="topbar">
        <div class="topbar-brand">
          <mat-icon>local_bar</mat-icon>
          <span>ThaiBev Assessment</span>
        </div>
        <div class="page-id-bar">IT 02-3</div>
        <button mat-stroked-button class="logout-btn" (click)="logout()">
          <mat-icon>logout</mat-icon>
          ออกจากระบบ
        </button>
      </div>

      <!-- Content -->
      <div class="dashboard-content">

        @if (loading()) {
          <div class="loading-center">
            <mat-spinner />
          </div>
        } @else {
          <!-- Welcome card -->
          <mat-card class="welcome-card">
            <div class="welcome-inner">
              <div class="avatar">
                <mat-icon>account_circle</mat-icon>
              </div>
              <div class="welcome-text">
                <h2>ยินดีต้อนรับ 👋</h2>
                <h1>{{ userData()?.username }}</h1>
                <mat-chip-set>
                  <mat-chip highlighted color="primary">
                    <mat-icon matChipAvatar>verified_user</mat-icon>
                    Authenticated
                  </mat-chip>
                </mat-chip-set>
              </div>
            </div>
          </mat-card>

          <!-- Info cards -->
          <div class="info-grid">
            <mat-card class="info-card">
              <mat-card-header>
                <mat-icon mat-card-avatar class="card-icon blue">badge</mat-icon>
                <mat-card-title>User ID</mat-card-title>
                <mat-card-subtitle>ระบุตัวตนในระบบ</mat-card-subtitle>
              </mat-card-header>
              <mat-card-content>
                <p class="info-value">#{{ userData()?.user_id }}</p>
              </mat-card-content>
            </mat-card>

            <mat-card class="info-card">
              <mat-card-header>
                <mat-icon mat-card-avatar class="card-icon green">person</mat-icon>
                <mat-card-title>Username</mat-card-title>
                <mat-card-subtitle>ชื่อผู้ใช้งาน</mat-card-subtitle>
              </mat-card-header>
              <mat-card-content>
                <p class="info-value">{{ userData()?.username }}</p>
              </mat-card-content>
            </mat-card>

            <mat-card class="info-card">
              <mat-card-header>
                <mat-icon mat-card-avatar class="card-icon orange">schedule</mat-icon>
                <mat-card-title>เข้าสู่ระบบเมื่อ</mat-card-title>
                <mat-card-subtitle>Session เริ่มต้น</mat-card-subtitle>
              </mat-card-header>
              <mat-card-content>
                <p class="info-value">{{ loginTime | date:'dd/MM/yyyy HH:mm' }}</p>
              </mat-card-content>
            </mat-card>

            <mat-card class="info-card token-card">
              <mat-card-header>
                <mat-icon mat-card-avatar class="card-icon purple">key</mat-icon>
                <mat-card-title>JWT Token</mat-card-title>
                <mat-card-subtitle>Bearer Token (truncated)</mat-card-subtitle>
              </mat-card-header>
              <mat-card-content>
                <code class="token-preview">{{ tokenPreview() }}</code>
              </mat-card-content>
            </mat-card>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .dashboard-wrapper {
      min-height: 100vh;
      background: #f0f2f5;
    }

    .topbar {
      display: flex;
      align-items: center;
      background: linear-gradient(135deg, #1a237e, #3949ab);
      color: white;
      padding: 0 24px;
      height: 64px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.2);

      .topbar-brand {
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: 18px;
        font-weight: 600;
        flex: 1;

        mat-icon { color: #ffd54f; }
      }

      .page-id-bar {
        font-size: 11px;
        opacity: 0.6;
        margin-right: 16px;
      }

      .logout-btn {
        color: white;
        border-color: rgba(255,255,255,0.5);
        display: flex;
        align-items: center;
        gap: 4px;
      }
    }

    .dashboard-content {
      max-width: 900px;
      margin: 0 auto;
      padding: 32px 16px;
    }

    .loading-center {
      display: flex;
      justify-content: center;
      padding: 80px;
    }

    .welcome-card {
      border-radius: 16px !important;
      margin-bottom: 24px;
      overflow: hidden;
      background: linear-gradient(135deg, #1a237e, #3949ab) !important;
      color: white !important;

      .welcome-inner {
        display: flex;
        align-items: center;
        gap: 24px;
        padding: 32px;

        .avatar mat-icon {
          font-size: 72px;
          width: 72px;
          height: 72px;
          color: #ffd54f;
        }

        .welcome-text {
          h2 {
            font-size: 14px;
            opacity: 0.8;
            font-weight: 400;
            margin-bottom: 4px;
          }
          h1 {
            font-size: 32px;
            font-weight: 700;
            margin-bottom: 12px;
          }
        }
      }
    }

    .info-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 16px;
    }

    .info-card {
      border-radius: 12px !important;

      .card-icon {
        border-radius: 8px;
        padding: 6px;
        font-size: 20px;
        width: 36px;
        height: 36px;
        display: flex;
        align-items: center;
        justify-content: center;

        &.blue   { background: #e3f2fd; color: #1565c0; }
        &.green  { background: #e8f5e9; color: #2e7d32; }
        &.orange { background: #fff3e0; color: #e65100; }
        &.purple { background: #f3e5f5; color: #6a1b9a; }
      }

      .info-value {
        font-size: 20px;
        font-weight: 600;
        color: #1a237e;
        padding: 8px 0 4px;
      }
    }

    .token-card {
      grid-column: 1 / -1;

      .token-preview {
        display: block;
        font-size: 11px;
        background: #f5f5f5;
        border-radius: 6px;
        padding: 10px 12px;
        word-break: break-all;
        color: #555;
        margin-top: 8px;
        line-height: 1.5;
      }
    }
  `]
})
export class DashboardComponent implements OnInit {
  private readonly authService = inject(AuthService);

  loading = signal(true);
  userData = signal<{ user_id: number; username: string } | null>(null);
  loginTime = new Date();

  private getLoginTimeFromToken(): Date {
    const token = this.authService.getToken();
    if (!token) return new Date();
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.iat ? new Date(payload.iat * 1000) : new Date();
    } catch {
      return new Date();
    }
  }

  tokenPreview(): string {
    const token = this.authService.getToken() ?? '';
    return token.length > 80 ? token.substring(0, 80) + '...' : token;
  }

  ngOnInit(): void {
    this.loginTime = this.getLoginTimeFromToken();
    // Verify token by calling protected /api/me endpoint
    this.authService.getMe().subscribe({
      next: data => {
        this.userData.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.authService.logout();
      }
    });
  }

  logout(): void {
    this.authService.logout();
  }
}
