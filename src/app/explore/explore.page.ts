
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonSearchbar,
  IonChip
} from '@ionic/angular';

@Component({
  selector: 'app-explore',
  templateUrl: './explore.page.html',
  styleUrls: ['./explore.page.scss'],
  imports: [
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonSearchbar,
    IonChip,
    CommonModule,
    FormsModule
  ],
})
export class ExplorePage implements OnInit {

  favoriteMovies: string[] = [];

  constructor() {}

  ngOnInit() {}

  toggleFavorite(movieTitle: string) {
    if (this.favoriteMovies.includes(movieTitle)) {
      this.favoriteMovies = this.favoriteMovies.filter(
        movie => movie !== movieTitle
      );
    } else {
      this.favoriteMovies.push(movieTitle);
    }
  }

  isFavorite(movieTitle: string): boolean {
    return this.favoriteMovies.includes(movieTitle);
  }
}
