import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/auth.service';
import { DemoStore } from '../../core/demo.store';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  email = '';
  password = '';
  error = signal('');
  loading = signal(false);

  constructor(private authService: AuthService, private demoStore: DemoStore, private router: Router) {}

  onDemo() {
    this.demoStore.reset();
    this.authService.startDemo();
    this.router.navigate(['/dashboard']);
  }

  onSubmit() {
    this.error.set('');
    this.loading.set(true);

    this.authService.login(this.email, this.password).subscribe({
      next: () => {
        this.loading.set(false);
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
  this.loading.set(false);
  this.error.set(err.error?.error || 'Error al iniciar sesión');
}
    });
  }
}