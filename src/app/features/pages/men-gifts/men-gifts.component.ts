import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
}

@Component({
  selector: 'app-men-gifts',
  standalone: true,
  imports: [MatIconModule, RouterLink],
  templateUrl: './men-gifts.component.html',
  styleUrl: './men-gifts.component.css'
})
export class MenGiftsComponent {

  products: Product[] = [
    {
      id: 1,
      name: 'Whisky darčekový set',
      price: 49.99,
      image: 'obrazky/muz-produkt-1.jpg',
      description: 'Luxusný darčekový set pre milovníkov kvalitnej whisky.'
    },
    {
      id: 2,
      name: 'Kožená peňaženka',
      price: 24.99,
      image: 'obrazky/muz-produkt-2.jpg',
      description: 'Elegantná pánska peňaženka z pravej kože.'
    }
  ];

}