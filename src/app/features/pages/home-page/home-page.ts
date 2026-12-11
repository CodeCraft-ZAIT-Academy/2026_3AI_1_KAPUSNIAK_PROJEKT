import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';

interface Category {
  id: number;
  name: string;
  image: string;
  icon: string;
  route: string;
}

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [MatIconModule, RouterLink],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css'
})
export class HomePageComponent {

  categories: Category[] = [
    {
      id: 1,
      name: 'Darčeky pre ženy',
      image: 'obrázky/darceky-pre-zeny.jpg',
      icon: 'favorite',
      route: '/darceky-pre-zeny'
    },
 {
  id: 2,
  name: 'Darčeky pre mužov',
  image: 'obrázky/darceky-pre-muzov.jpg',
  icon: 'workspace_premium',
  route: '/darceky-pre-muzov'
},
  {
  id: 3,
  name: 'Vianočné darčeky',
  image: 'obrázky/vianocne-darceky.jpg',
  icon: 'redeem',
  route: '/vianocne-darceky'
},
   {
  id: 4,
  name: 'Narodeninové darčeky',
  image: 'obrázky/narodeninove-darceky.jpg',
  icon: 'cake',
  route: '/narodeninove-darceky'
}
  ];



  scrollTo(sectionId: string): void {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}

