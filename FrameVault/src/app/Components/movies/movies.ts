import { MoviesData } from './../../models/movies-data';
import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { Observable, Subscription } from 'rxjs';
import { MoviesService } from '../../services/movies.service';

@Component({
  selector: 'app-movies',
  imports: [],
  templateUrl: './movies.html',
  styleUrl: './movies.css',
})
export class Movies implements OnInit, OnDestroy {
  private readonly moviesService = inject(MoviesService);
  MoviesDataList:MoviesData[]=[]
  refSub$!:Subscription;
  ngOnInit(): void {
    this.moviesService.getAllMovies().subscribe({
      next: (res) => {this.MoviesDataList=res.results},
      error: (err) => {console.log(err)},
      complete: () => {},
    });
    this.getAllMoviesData()
  }
  getAllMoviesData():void{
  this.refSub$ = this.moviesService.getAllMovies().subscribe({});
  };
  ngOnDestroy(): void {

this.refSub$.unsubscribe();
  }
}
