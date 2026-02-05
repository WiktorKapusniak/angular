import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { PlayerProfile, PlayerRequest } from '../interfaces/player.model';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';
@Injectable({
  providedIn: 'root',
})
export class PlayersService {
  private HttpClient = inject(HttpClient);

  public configName(player_name: string): string {
    return player_name
      .toUpperCase()
      .trim()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/Ł/g, 'L')
      .replace(/ł/g, 'l')
      .replace(/\s+/g, '_');
  }

  public getPlayers(): Observable<PlayerRequest> {
    return this.HttpClient.get<PlayerRequest>(`${environment.transfermarktApi}/clubs/2118/players`);
  }
  public getPlayerById(id: string): Observable<PlayerProfile> {
    return this.HttpClient.get<PlayerProfile>(`${environment.transfermarktApi}/players/${id}/profile`);
  }
}
