import { inject } from '@angular/core';
import { ResolveFn, Router } from '@angular/router';
import { catchError, EMPTY, map, forkJoin } from 'rxjs';
import { PlayerProfile, Player } from '../interfaces/player.model';
import { PlayersService } from '../services/players.service';

export const playerDataResolver: ResolveFn<{ player: Player; profile: PlayerProfile }> = (route, _state) => {
  const router = inject(Router);
  const playersService = inject(PlayersService);

  const playerId = route.paramMap.get('playerId');
  if (!playerId) {
    void router.navigateByUrl('/not-found');

    return EMPTY;
  }

  return forkJoin({
    players: playersService.getPlayers(),
    playerProfile: playersService.getPlayerById(playerId),
  }).pipe(
    map(({ players, playerProfile }) => {
      const playerFromList = players.players.find((p) => p.id === playerId);

      if (!playerFromList) {
        throw new Error('Player not found in list');
      }

      return {
        player: playerFromList,
        profile: playerProfile,
      };
    }),
    catchError(() => {
      void router.navigateByUrl('/not-found');

      return EMPTY;
    }),
  );
};
