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
  selector: 'app-women-gifts',
  standalone: true,
  imports: [MatIconModule, RouterLink],
templateUrl: './women-gifts.component.html',
  styleUrl: './women-gifts.component.css'
})
export class WomenGiftsComponent {

  products: Product[] = [
    {
      id: 1,
      name: 'Luxusná darčeková sada',
      price: 39.99,
      image: 'obrázky/zena-produkt-1.jpg',
      description: 'Elegantná sada vhodná na narodeniny aj sviatok.'
    },
    {
      id: 2,
      name: 'Voňavá sviečka',
      price: 14.99,
      image: 'obrázky/zena-produkt-2.jpg',
      description: 'Prémiová sviečka s jemnou vôňou vanilky.'
    }
  ];

}