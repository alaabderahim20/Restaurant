import { Component } from '@angular/core';
import { Foodservice } from '../services/food/foodservice';
import { CommonModule } from '@angular/common';
import { foodmodel } from '../shared/models/foodmodel';
import { Search } from '../search/search';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Tags } from '../tags/tags';
import { CartPage } from '../cart-page/cart-page';
import { NotFound } from '../not-found/not-found';

@Component({
  selector: 'app-home',
  imports: [CommonModule, Search, Tags, RouterLink , NotFound],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  foods:foodmodel[] = [];
  constructor (private _foodService: Foodservice , private route: ActivatedRoute){}

  ngOnInit(): void {
    this.route.params.subscribe( params => {
      if(params['searchTerm'])
        this.foods = this._foodService.getAll().filter(food => food.name.toLocaleLowerCase().includes(params['searchTerm'].toLocaleLowerCase()));
    
      else if (params['tag'])
        this.foods = this._foodService.getAllFoodByTag(params['tag']);
      else 
        this.foods = this._foodService.getAll();
    } )
    
  }

}
