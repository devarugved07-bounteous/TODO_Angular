import { Component } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html'
})
export class LoginComponent {

  username = '';
  password = '';
  message = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  login() {
  this.message = ''; // reset message

  this.authService.login(this.username, this.password)
    .subscribe({
      next: (res: any) => {
        console.log(res);

        if (res.success) {
          localStorage.setItem('token', 'true');
          this.router.navigate(['dashboard']);
        } else {
          this.message = 'Invalid username or password';
        }
      },
      error: () => {
        this.message = 'Server not reachable';
      }
    });
}
}