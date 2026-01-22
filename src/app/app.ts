import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './components/navbar/navbar';
import {ProductCard} from './components/product-card/product-card';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, ProductCard],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('angular-demo-service');
}
