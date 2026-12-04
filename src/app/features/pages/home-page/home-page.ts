import { Component } from '@angular/core';

interface Category {
  id: number;
  name: string;
  image: string;
}

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css'
})
export class HomePageComponent {

categories: Category[] = [
  {
    id: 1,
    name: 'Darčeky pre ženy',
    image: 'obrázky/darceky-pre-zeny.jpg'
  },
  {
    id: 2,
    name: 'Darčeky pre mužov',
    image: 'obrázky/darceky-pre-muzov.jpg'
  },
  {
    id: 3,
    name: 'Vianočné darčeky',
    image: 'obrázky/vianocne-darceky.jpg'
  },
  {
    id: 4,
    name: 'Narodeninové darčeky',
    image: 'obrázky/narodeninove-darceky.jpg'
  }
];

}