import { Injectable } from '@angular/core';
import { foodmodel } from '../../shared/models/foodmodel';
import { tagmodel } from '../../shared/models/tagmodel';


@Injectable({
  providedIn: 'root'
})
export class Foodservice {


  getFoodById( id:number ) : foodmodel{
    return this.getAll().find(food => food.id == id)!;
  }
  
  getAllTags():tagmodel[]{

    return [
      { name: 'All', count: 14 },
      { name: 'FastFood', count: 4 },
      { name: 'Pizza', count: 1 },
      { name: 'Lunch', count: 5 },
      { name: 'SlowFood', count: 4 },
      { name: 'Hamburger', count: 1 },
      { name: 'Fry', count: 2 },
      { name: 'Soup', count: 1 },
    ];

  }

   
  getAllFoodByTag(tag: string) : foodmodel[]{
    if(tag == "All")
      return this.getAll();
    else 
      return this.getAll().filter(food => food.tags?.includes(tag));
  }
  
  getAll(): foodmodel[]{
    return [
      {
        id: 1,
        name: 'Pizza Pepperoni',
        cookTime: '10-20',
        price: 10,
        favorite: false,
        origins: ['italy'],
        stars: 4.5,
        imageUrl:'https://assets.surlatable.com/m/15a89c2d9c6c1345/72_dpi_webp-REC-283110_Pizza.jpg',
        tags: ['FastFood', 'Pizza', 'Lunch'],
      },
      {
        id: 2,
        name: 'Tacos',
        price: 20,
        cookTime: '20-30',
        favorite: true,
        origins: ['Mexique', 'Amérique'],
        stars: 4.7,
        imageUrl:'https://linstant-m.tn//uploads/2397.png',
        tags: ['FastFood', 'Lunch'],
      },
      {
        id: 3,
        name: 'Hamburger',
        price: 5,
        cookTime: '10-15',
        favorite: false,
        origins: ['germany', 'us'],
        stars: 3.5,
        imageUrl:'https://burgor.be/wp-content/uploads/2023/06/350783565_1266460687596220_4251862732820358423_n-750x465.jpg',
        tags: ['FastFood', 'Hamburger'],
      },
      {
        id: 4,
        name: 'Pasta',
        price: 2,
        cookTime: '15-20',
        favorite: true,
        origins: ['Italy'],
        stars: 4.0,
        imageUrl:'https://images.immediate.co.uk/production/volatile/sites/2/2023/09/Vodka-pasta-b4629ea.jpg?resize=1200%2C630',
        tags: ['SlowFood', 'Fry'],
      },
      {
        id: 5,
        name: 'Chicken Soup',
        price: 11,
        cookTime: '40-50',
        favorite: false,
        origins: ['india', 'asia'],
        stars: 3.0,
        imageUrl:'https://img.cuisineaz.com/660x660/2013/12/20/i65857-soupe-de-carottes-au-cury.jpeg',
        tags: ['SlowFood', 'Soup'],
      },
      {
        id: 6,
        name: 'Salade',
        price: 12,
        cookTime: '15-30',
        favorite: false,
        origins: ['Italy'],
        stars: 4.0,
        imageUrl:'https://gudis-shop.pt/cdn/shop/articles/SaladaMorangoQUeijoCOttage.png?v=1740571412',
        tags: ['Salade', 'Lunch'],
      },
      {
        id: 7,
        name: 'Fried Potatoes',
        price: 7,
        cookTime: '10-20',
        favorite: false,
        origins: ['belgium', 'france'],
        stars: 3.0,
        imageUrl:'https://t4.ftcdn.net/jpg/00/26/82/23/360_F_26822341_swKI2MWFJOUbnoJ9MIyJQauYJxMVeUIM.jpg',
        tags: ['FastFood', 'Fry'],
      },
      {
        id: 8,
        name: 'escalope grillé',
        price: 16,
        cookTime: '40-50',
        favorite: false,
        origins: ['France'],
        stars: 4.0,
        imageUrl:'https://lovegrowswild.com/wp-content/uploads/2023/06/Grilled-Tajin-Chicken-1.jpg',
        tags: ['SlowFood', 'Lunch'],
      },
      {
        id: 9,
        name: 'Crevette sauté',
        price: 50,
        cookTime: '40-50',
        favorite: false,
        origins: ['italy'],
        stars: 4.0,
        imageUrl:'https://gardeninthekitchen.com/wp-content/uploads/2025/06/tajin-lime-shrimp_9971.jpg',
        tags: ['SlowFood', 'Lunch'],
      },
           
     ];
      

}
}