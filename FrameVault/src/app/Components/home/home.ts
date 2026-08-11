import { Component, inject, OnInit } from '@angular/core';
import { MoviesService } from '../../services/movies.service';
import { MoviesData } from '../../models/movies-data';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {

  private readonly moviesService = inject(MoviesService);

  MoviesDataList: MoviesData[] = [];

  ngOnInit(): void {
    this.moviesService.getAllMovies().subscribe({
      next: (res) => {
        this.MoviesDataList = res.results;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
