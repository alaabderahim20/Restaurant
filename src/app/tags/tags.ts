import { Component, Input } from '@angular/core';
import { tagmodel } from '../shared/models/tagmodel';
import { CommonModule } from '@angular/common';
import { routes } from '../app.routes';
import { RouterLink } from '@angular/router';
import { Foodservice } from '../services/food/foodservice';

@Component({
  selector: 'app-tags',
  imports: [ CommonModule , RouterLink ],
  templateUrl: './tags.html',
  styleUrl: './tags.css'
})
export class Tags {

  @Input()
  foodPageTags ?: string[];
  tags?: tagmodel[];
  

  constructor( private  _foodService: Foodservice ){}

  ngOnInit(): void {

    if(!this.foodPageTags)
    this.tags = this._foodService.getAllTags();
  }

}
