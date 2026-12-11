import { Routes } from '@angular/router';
import { HomePageComponent } from './features/pages/home-page/home-page';
import { WomenGiftsComponent } from './features/pages/women-gifts/women-gifts.component';
import { MenGiftsComponent } from './features/pages/men-gifts/men-gifts.component';
import { ChristmasGiftsComponent } from './features/pages/christmas-gifts/christmas-gifts.component';
import { BirthdayGiftsComponent } from './features/pages/birthday-gifts/birthday-gifts.component';



export const routes: Routes = [
  {
    path: '',
    component: HomePageComponent,
    title: 'Domov'
  },
  {
  path: 'darceky-pre-zeny',
  component: WomenGiftsComponent,
  title: 'Darčeky pre ženy'
},
{
  path: 'darceky-pre-muzov',
  component: MenGiftsComponent,
  title: 'Darčeky pre mužov'
},
{
  path: 'vianocne-darceky',
  component: ChristmasGiftsComponent,
  title: 'Vianočné darčeky'
},
{
  path: 'narodeninove-darceky',
  component: BirthdayGiftsComponent,
  title: 'Narodeninové darčeky'
}

];