import { PlayersService } from './../../services/players.service';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { Player, PlayerRequest } from '../../models/player.model';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { InputGroupModule } from 'primeng/inputgroup';
import { InputGroupAddonModule } from 'primeng/inputgroupaddon';
import { Select } from 'primeng/select';
import { FormsModule } from '@angular/forms';
import { CheckboxModule } from 'primeng/checkbox';
// import { Subject } from 'rxjs';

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
export class PlayerListComponent implements OnInit {
  private playersService = inject(PlayersService);
  private router = inject(Router);

  // private click$ = new Subject<string>();
  // private destroy$ = new Subject<void>();

  protected loading = signal(true);

  protected players = signal<Player[]>([]);
  protected allPositions = computed(() => Array.from(new Set(this.players().map((p) => p.position))));

  protected positions = computed<string[]>(() => {
    const grouped = this.playersSortedFiltered();

    let positions = Object.keys(grouped);

    if (this.filterPosition()) {
      positions = positions.filter((pos) => pos === this.filterPosition());
    }

    return this.positionSortOption() === 'position-desc' ? [...positions].reverse() : positions;
  });

  protected filterName = signal<string>('');
  protected filterPosition = signal<string>('');
  protected filterPolish = signal<boolean>(false);

  protected positionSortOption = signal<string>('position-asc');
  protected ageSortOption = signal<string>('');

  protected positionSortOptions = [
    { name: 'Position Ascending', value: 'position-asc' },
    { name: 'Position Descending', value: 'position-desc' },
  ];
  protected ageSortOptions = [
    { name: 'Age Ascending', value: 'age-asc' },
    { name: 'Age Descending', value: 'age-desc' },
  ];

  // eslint-disable-next-line complexity
  protected playersSortedFiltered = computed((): PlayersByPosition => {
    const groupedPlayers: PlayersByPosition = this.players().reduce((acc: PlayersByPosition, player) => {
      const position = player.position || 'OTHER';
      if (!acc[position]) {
        acc[position] = [];
      }
      acc[position].push(player);

      return acc;
    }, {} as PlayersByPosition);

    // apply filters

    if (this.filterPolish()) {
      for (const pos in groupedPlayers) {
        groupedPlayers[pos] = groupedPlayers[pos]?.filter((player) => player.nationality[0] === 'Poland');
      }
    }
    if (this.filterName()) {
      for (const pos in groupedPlayers) {
        groupedPlayers[pos] = groupedPlayers[pos]?.filter((player) =>
          player.name.toLowerCase().includes(this.filterName().toLowerCase()),
        );
      }
    }

    // apply age sorting
    for (const pos in groupedPlayers) {
      const players = groupedPlayers[pos];

      if (!players) continue;

      if (this.ageSortOption() === 'age-asc') {
        groupedPlayers[pos] = [...players].sort((a, b) => a.age - b.age);
      } else if (this.ageSortOption() === 'age-desc') {
        groupedPlayers[pos] = [...players].sort((a, b) => b.age - a.age);
      }
    }

    return groupedPlayers;
  });

  public onPlayerClick(playerId: string): void {
    // this.click$.next(playerId);
    void this.router.navigate(['/home', playerId]);
  }
  public clearFilters(): void {
    this.filterName.set('');
    this.filterPosition.set('');
    this.filterPolish.set(false);
  }

  // public navigateToPlayerProfile(playerId: string): void {
  //   console.log('test');
  //   void this.router.navigate(['/home', playerId]);
  // }

  public ngOnInit(): void {
    // this.click$
    //   // .pipe(throttleTime(500), takeUntil(this.destroy$))
    //   .subscribe((playerId) => this.navigateToPlayerProfile(playerId));

    this.playersService.getPlayers().subscribe({
      next: (data: PlayerRequest) => {
        const players: Player[] = data.players
          .map((player) => ({
            ...player,
            photoUrl: `/players/${this.playersService.configName(player.name)}.png`,
          }))
          .filter((player) => player.name !== 'Oskar Tomczyk');

        this.loading.set(false);
        this.players.set(players);
        console.log(this.players());
        console.log(this.positions());
      },
      error: (err) => {
        console.error('Error loading players:', err);
        this.loading.set(false);
      },
    });
  }

  // public ngOnDestroy(): void {
  //   this.destroy$.next();
  //   this.destroy$.complete();
  // }
}
