import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink , CommonModule],
  templateUrl: './not-found.html',
  styleUrl: './not-found.css'
})
export class NotFound {

  
  @Input() visible: boolean = false;
  
  @Input() notFoundMessage: string = "Nothing Found!";

  @Input() resetLinkText: string = "Reset";

  @Input() resetLinkRoute: string = "/";

}
