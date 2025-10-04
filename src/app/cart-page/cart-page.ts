import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Cart } from '../services/cart/cart';
import { CartItem } from '../shared/models/cartitem';
import { cart } from '../shared/models/cart';
import { NotFound } from '../not-found/not-found';

@Component({
  selector: 'app-cart-page',
  imports: [ CommonModule , RouterLink , NotFound],
  templateUrl: './cart-page.html',
  styleUrl: './cart-page.css'
})
export class CartPage {

  cart!: cart;
  constructor(private _cartService: Cart) { 
    this.setCart();
  }
  ngOnInit(): void {
  }

  removeFromCart(cartItem:CartItem){
    this._cartService.removeFromCart(cartItem.food.id);
    this.setCart();
  }

  changeQuantity(cartItem:CartItem, quantityInString:string){
    const quantity= parseInt(quantityInString);
    this._cartService.changeQuantity(cartItem.food.id, quantity);
    this.setCart();
  }

  setCart(){
    this.cart = this._cartService.getCart();
  }


}
