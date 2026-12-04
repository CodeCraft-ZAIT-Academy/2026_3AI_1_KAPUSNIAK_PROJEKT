import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

interface Category {
  id: number;
  name: string;
  image: string;
  icon: string;
}

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [MatIconModule],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
})
export class HomePageComponent {
  categories: Category[] = [
    {
      id: 1,
      name: 'Darčeky pre ženy',
      image: 'obrázky/darceky-pre-zeny.jpg',
      icon: 'spa',
    },
    {
      id: 2,
      name: 'Darčeky pre mužov',
      image: 'obrázky/darceky-pre-muzov.jpg',
      icon: 'watch',
    },
    {
      id: 3,
      name: 'Vianočné darčeky',
      image: 'obrázky/vianocne-darceky.jpg',
      icon: 'ac_unit',
    },
    {
      id: 4,
      name: 'Narodeninové darčeky',
      image: 'obrázky/narodeninove-darceky.jpg',
      icon: 'cake',
    },
  ];
}
