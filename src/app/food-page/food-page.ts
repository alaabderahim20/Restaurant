import { Component } from '@angular/core';
import { foodmodel } from '../shared/models/foodmodel';
import { Foodservice } from '../services/food/foodservice';
import { ActivatedRoute, Route, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Tags } from '../tags/tags';
import { Cart } from '../services/cart/cart';
import { NotFound } from '../not-found/not-found';

@Component({
  selector: 'app-food-page',
  imports: [ CommonModule , Tags , NotFound],
  templateUrl: './food-page.html',
  styleUrl: './food-page.css'
})
export class FoodPage {
  public get router(): Route {
    return this.router;
  }
  public set router(value: Route) {
    this.router = value;
  }

  food!: foodmodel;

  constructor( private _foodService: Foodservice , private activatedRoute: ActivatedRoute , private _cartService: Cart , private _router: Router){
    activatedRoute.params.subscribe((params) => {
      if(params['id'])
        this.food = _foodService.getFoodById(params['id']);
    })
  }

   addToCart(){
    this._cartService.addToCart(this.food);
    this._router.navigateByUrl('/cart-page');
  }

}
