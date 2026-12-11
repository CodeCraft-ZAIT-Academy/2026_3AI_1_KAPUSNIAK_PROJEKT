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
  selector: 'app-birthday-gifts',
  standalone: true,
  imports: [
    MatIconModule,
    RouterLink
  ],
  templateUrl: './birthday-gifts.component.html',
  styleUrl: './birthday-gifts.component.css'
})
export class BirthdayGiftsComponent {

  products: Product[] = [
    {
      id: 1,
      name: 'Narodeninový darčekový box',
      price: 29.99,
      image: 'obrazky/birthday-produkt-1.jpg',
      description: 'Originálny darčekový box vhodný na každú oslavu.'
    },
    {
      id: 2,
      name: 'Personalizovaný hrnček',
      price: 16.99,
      image: 'obrazky/birthday-produkt-2.jpg',
      description: 'Hrnček s vlastným menom alebo venovaním.'
    }
  ];

}