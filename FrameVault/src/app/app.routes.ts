import { Routes } from '@angular/router';
import { Navbar } from './Components/navbar/navbar';
import { Home } from './Components/home/home';
import { Movies } from './Components/movies/movies';
import { Products } from './Components/products/products';
import { NotFound } from './Components/not-found/not-found';

export const routes: Routes = [
  {path:'',component:Home},
  {path:'home',component:Home},
  {path:'movies',component:Movies},
  {path:'products',component:Products},
  {path:'**',component:NotFound}
];
