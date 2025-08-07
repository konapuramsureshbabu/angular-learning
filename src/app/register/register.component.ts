import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms'; // Add this
import { RouterLink } from '@angular/router'; // For routerLink

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterLink], // Add FormsModule and RouterLink
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent {
  username: string = '';
  email: string = '';
  password: string = '';

  constructor(private router: Router) {}

  onSubmit() {
    console.log('Register:', this.username, this.email, this.password);
    this.router.navigate(['/login']);
  }
}