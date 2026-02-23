import { Component } from '@angular/core';
import { Footer } from '../layout/footer/footer';
import { Header } from '../layout/header/header';
import {  RouterOutlet } from '@angular/router';
import { Homepage } from '../homepage/homepage';

@Component({
  selector: 'app-home',
  imports: [Footer,Header,RouterOutlet,Homepage],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

}
