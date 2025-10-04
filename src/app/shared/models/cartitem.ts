import { foodmodel } from "./foodmodel";

export class CartItem{

    constructor ( food: foodmodel ) {
        this.food = food;
    }
    food: foodmodel;
    quantity: number = 1;


    get Price(): number{
        return this.food.price * this.quantity;
    }

}