import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-header',
   standalone: true,
  imports: [RouterModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  placeholders = [
    'Search "bread"',
    'Search "milk"',
    'Search "chips"',
    'Search "apples"',
    'Search "chocolate"',
  ];

  currentPlaceholder = this.placeholders[0];
  private index = 0;
  animate = false;

  ngOnInit() {
    setInterval(() => {
      // start exit animation
      this.animate = true;

      setTimeout(() => {
        // change text mid-animation
        this.index = (this.index + 1) % this.placeholders.length;
        this.currentPlaceholder = this.placeholders[this.index];

        // restart animation
        this.animate = false;
      }, 400);
    }, 1200); // every ~1.2s feels natural
  }
}
