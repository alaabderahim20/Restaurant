import { Component } from '@angular/core';
import { CartPage } from '../cart-page/cart-page';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [ RouterLink ],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {

}
