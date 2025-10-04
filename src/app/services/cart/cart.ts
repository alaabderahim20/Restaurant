import { Injectable } from '@angular/core';
import { cart } from '../../shared/models/cart';
import { foodmodel } from '../../shared/models/foodmodel';
import { CartItem } from '../../shared/models/cartitem';

@Injectable({
  providedIn: 'root'
})
export class Cart {

  private cart: cart = new cart();

  addToCart(food: foodmodel):void{
    let cartItem = this.cart.items.find(item => item.food.id === food.id);
    if(cartItem){
      this.changeQuantity(food.id, cartItem.quantity + 1);
      return;
    }
    this.cart.items.push(new CartItem(food));
  }

  removeFromCart(foodId:number): void{
    this.cart.items = 
    this.cart.items.filter(item => item.food.id != foodId);
  }

  changeQuantity(foodId:number, quantity:number){
    let cartItem = this.cart.items.find(item => item.food.id === foodId);
    if(!cartItem) return;
    cartItem.quantity = quantity;
  }

   getCart():cart{
    return this.cart;
  }

}
