import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-search',
  imports: [FormsModule],
  templateUrl: './search.html',
  styleUrl: './search.css'
})
export class Search {

  searchTerm:string = "";
  constructor (private route:ActivatedRoute , private router: Router) {}


  ngOnInit():void {
    this.route.params.subscribe(params => {
      if(params['searchTerm'])
      this.searchTerm = params['searchTerm'];
    })
  }

  search(): void {
    if(this.searchTerm)
      this.router.navigateByUrl('/search/' + this.searchTerm);

  }
}
