import { PlayersService } from './../../services/players.service';
import { Component, inject, OnInit } from '@angular/core';
import { Player, PlayerRequest } from '../../models/player.model';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { InputGroupModule } from 'primeng/inputgroup';
import { InputGroupAddonModule } from 'primeng/inputgroupaddon';
import { Select } from 'primeng/select';
import { FormsModule } from '@angular/forms';
import { CheckboxModule } from 'primeng/checkbox';

type PlayersByPosition = Record<string, Player[]>;

@Component({
  selector: 'app-player-list',
  imports: [
    CommonModule,
    ProgressSpinnerModule,
    InputGroupModule,
    InputGroupAddonModule,
    Select,
    FormsModule,
    CheckboxModule,
  ],
  templateUrl: './player-list.component.html',
  styleUrl: './player-list.component.scss',
})
export class PlayerListComponent implements OnInit {
  public filterUsername: string = '';
  public filterPosition: string = 'ALL';
  public filterPolish: boolean = false;

  protected players: Player[] = [];
  protected playersByPosition: PlayersByPosition = {};
  protected positions: string[] = [];
  public loading = true;

  private playersService = inject(PlayersService);
  private router = inject(Router);

  private configName(player_name: string): string {
    return player_name
      .toUpperCase()
      .trim()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/Ł/g, 'L')
      .replace(/ł/g, 'l')
      .replace(/\s+/g, '_');
  }

  public clearFilters(): void {
    this.filterUsername = '';
  }
  private groupPlayersByPosition(players: Player[]): void {
    this.playersByPosition = players.reduce((acc: PlayersByPosition, player) => {
      const position = player.position || 'OTHER';
      // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
      if (!acc[position]) {
        acc[position] = [];
      }
      acc[position].push(player);

      return acc;
    }, {} as PlayersByPosition);

    this.positions = Object.keys(this.playersByPosition);
  }

  public ngOnInit(): void {
    this.playersService.getPlayers().subscribe({
      next: (data: PlayerRequest) => {
        this.players = data.players
          .map((player) => ({
            ...player,
            photoUrl: `/players/${this.configName(player.name)}.png`,
          }))
          .filter((player) => player.name !== 'Oskar Tomczyk');

        this.groupPlayersByPosition(this.players);
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading players:', err);
        this.loading = false;
      },
    });
  }
}
