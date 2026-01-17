import { Component } from '@angular/core';
import { PlayerListComponent } from '../player-list/player-list.component';
@Component({
  selector: 'app-home',
  imports: [PlayerListComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {}
