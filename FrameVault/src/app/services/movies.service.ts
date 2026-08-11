import { HttpClient } from '@angular/common/http';
import { Movies } from './../Components/movies/movies';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { MoviesDataResponse } from '../models/movies-data';

@Injectable({
  providedIn: 'root',
})
export class MoviesService {
  private readonly httpClient = inject (HttpClient);
  getAllMovies():Observable<MoviesDataResponse>{
  return this.httpClient.get<MoviesDataResponse>('https://api.themoviedb.org/3/trending/all/day?api_key=e7b7cec56822b2e69d230ca5ebdc5bf1&language=en-US');
  }
}
