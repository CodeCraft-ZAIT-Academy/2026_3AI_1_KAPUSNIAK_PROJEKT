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
  selector: 'app-christmas-gifts',
  standalone: true,
  imports: [
    MatIconModule,
    RouterLink
  ],
  templateUrl: './christmas-gifts.component.html',
  styleUrl: './christmas-gifts.component.css'
})
export class ChristmasGiftsComponent {

  products: Product[] = [
    {
      id: 1,
      name: 'Vianočný darčekový balík',
      price: 34.99,
      image: 'obrázky/vianoce-produkt-1.jpg',
      description: 'Elegantný vianočný balík plný sladkostí.'
    },
    {
      id: 2,
      name: 'Vianočný hrnček s menom',
      price: 12.99,
      image: 'obrázky/vianoce-produkt-2.jpg',
      description: 'Originálny hrnček pod stromček.'
    }
  ];

}