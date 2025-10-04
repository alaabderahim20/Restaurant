import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { FormsModule } from '@angular/forms';
import { CartPage } from './cart-page/cart-page';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet , Header , FormsModule , CartPage],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Restaurant');
}
