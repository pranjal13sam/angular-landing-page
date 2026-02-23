import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CarouselModule } from 'ngx-owl-carousel-o';

@Component({
  selector: 'app-homepage',
  standalone: true,
  imports: [CommonModule, CarouselModule],
  templateUrl: './homepage.html',
  styleUrls: ['./homepage.css'],
})
export class Homepage {
  // Banner Images
  images = [
    'assets/images/Banner1.jpg',
    'assets/images/Banner2.jpg',
    'assets/images/Banner3.jpg'
  ];

  // Banner Carousel Options
  carouselOptions = {
    loop: true,
    autoplay: true,
    autoplayTimeout: 3000, // 3 seconds
    autoplayHoverPause: true,
    items: 1,
    dots: true,
    nav: false,
  };

  // Categories List
  categories = [
    { name: 'Fruits & Vegetables', image: 'assets/images/Fruits&Vegetables.png' },
    { name: 'Dairy & Eggs', image: 'assets/images/Dairy&Eggs.png' },
    { name: 'Bakery', image: 'assets/images/Bakery.png' },
    { name: 'Snacks', image: 'assets/images/Snacks.png' },
    { name: 'Beverages', image: 'assets/images/Beverages.png' },
    { name: 'Chocolates', image: 'assets/images/Chocolates.png' },
  ];

  // Categories Carousel Options
  categoriesOptions = {
    loop: true,
    autoplay: true,
    autoplayTimeout: 2000, // 2 seconds
    autoplayHoverPause: true,
    margin: 16,
    responsive: {
      0: { items: 2 },
      640: { items: 3 },
      1024: { items: 4 },
      1280: { items: 5 }
    },
    dots: false,
    nav: false,
  };

  // Popular Products List
popularProducts = [
  {
    name: 'Fresh Apples',
    image: 'assets/images/Apples.png',
    price: 120
  },
  {
    name: 'Amul Milk',
    image: 'assets/images/AmulMilk.png',
    price: 56
  },
  {
    name: 'Britannia Bread',
    image: 'assets/images/BritanniaBread.png',
    price: 45
  },
  {
    name: 'Lays Chips',
    image: 'assets/images/LaysChips.png',
    price: 30
  },
  {
    name: 'Coca Cola',
    image: 'assets/images/Coca-Cola.png',
    price: 40
  },
  {
    name: 'Dairy Milk',
    image: 'assets/images/DairyMilk.png',
    price: 60
  }
];

// Popular Products Carousel Options
popularProductsOptions = {
  loop: true,
  autoplay: true,
  autoplayTimeout: 2500,
  autoplayHoverPause: true,
  margin: 16,
  responsive: {
    0: { items: 2 },
    640: { items: 3 },
    1024: { items: 4 },
    1280: { items: 5 }
  },
  dots: false,
  nav: false,
};


}
