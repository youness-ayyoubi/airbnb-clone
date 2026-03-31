import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from "./components/navbar/navbar.component";
import { LoginModalComponent } from './components/modals/login-modal/login-modal.component';
import { RegisterModalComponent } from './components/modals/register-modal/register-modal.component';
import { RentModalComponent } from "./components/models/rent-modal/rent-modal.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponent, LoginModalComponent, RegisterModalComponent, RentModalComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
 
}
