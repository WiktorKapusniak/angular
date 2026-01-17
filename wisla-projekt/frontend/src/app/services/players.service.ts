import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Player, PlayerRequest } from '../models/player.model';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class PlayersService {
  public HttpClient = inject(HttpClient);
  public getPlayers(): Observable<PlayerRequest> {
    return this.HttpClient.get<PlayerRequest>('http://localhost:8000/clubs/2118/players');
  }
  public getPlayerById(id: string): Observable<Player> {
    return this.HttpClient.get<Player>(`http://localhost:8000/players/${id}`);
  }
}
