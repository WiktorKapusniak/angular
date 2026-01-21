import { PlayersService } from './../../services/players.service';
import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { Player, PlayerRequest } from '../../models/player.model';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { InputGroupModule } from 'primeng/inputgroup';
import { InputGroupAddonModule } from 'primeng/inputgroupaddon';
import { Select } from 'primeng/select';
import { FormsModule } from '@angular/forms';
import { CheckboxModule } from 'primeng/checkbox';
import { Subject, takeUntil, throttleTime } from 'rxjs';

type PlayersByPosition = Partial<Record<string, Player[]>>;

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
export class PlayerListComponent implements OnInit, OnDestroy {
  private click$ = new Subject<string>();
  private destroy$ = new Subject<void>();

  public filterUsername: string = '';
  public filterPosition: string = 'ALL';
  public filterPolish: boolean = false;

  protected players: Player[] = [];
  protected playersByPosition: PlayersByPosition = {};
  protected positions: string[] = [];
  public loading = true;

  protected positionSortOption: string = '';
  protected positionSortOptions = [
    { name: 'Position Ascending', value: 'position-asc' },
    { name: 'Position Descending', value: 'position-desc' },
  ];

  protected ageSortOption: string = '';
  protected ageSortOptions = [
    { name: 'Age Ascending', value: 'age-asc' },
    { name: 'Age Descending', value: 'age-desc' },
  ];

  private playersService = inject(PlayersService);
  private router = inject(Router);

  public onPlayerClick(playerId: string): void {
    this.click$.next(playerId);
  }

  public clearFilters(): void {
    this.filterUsername = '';
  }
  private groupPlayersByPosition(players: Player[]): void {
    this.playersByPosition = players.reduce((acc: PlayersByPosition, player) => {
      const position = player.position || 'OTHER';
      if (!acc[position]) {
        acc[position] = [];
      }
      acc[position].push(player);

      return acc;
    }, {} as PlayersByPosition);

    this.positions = Object.keys(this.playersByPosition);
  }

  public navigateToPlayerProfile(playerId: string): void {
    console.log('test');
    void this.router.navigate(['/home', playerId]);
  }

  public ngOnInit(): void {
    this.click$
      .pipe(throttleTime(500), takeUntil(this.destroy$))
      .subscribe((playerId) => this.navigateToPlayerProfile(playerId));

    this.playersService.getPlayers().subscribe({
      next: (data: PlayerRequest) => {
        this.players = data.players
          .map((player) => ({
            ...player,
            photoUrl: `/players/${this.playersService.configName(player.name)}.png`,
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

  public ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
