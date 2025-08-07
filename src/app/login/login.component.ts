import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms'; // Add this
import { RouterLink } from '@angular/router'; // For routerLink

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink], // Add FormsModule and RouterLink
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  email: string = '';
  password: string = '';

  constructor(private router: Router) {}

  onSubmit() {
    console.log('Login:', this.email, this.password);
    this.router.navigate(['/dashboard']);
  }
}