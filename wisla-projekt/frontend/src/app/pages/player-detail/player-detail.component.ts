import { Component, inject, OnInit } from '@angular/core';
import { Player, PlayerProfile } from '../../interfaces/player.model';
import { ActivatedRoute } from '@angular/router';
import { PlayersService } from '../../services/players.service';
import { CurrencyPipe, DatePipe } from '@angular/common';

interface PlayerData {
  player: Player;
  profile: PlayerProfile;
}

@Component({
  selector: 'app-player-detail',
  imports: [DatePipe, CurrencyPipe],
  templateUrl: './player-detail.component.html',
  styleUrl: './player-detail.component.scss',
})
export class PlayerDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private playersService = inject(PlayersService);
  protected playerData!: PlayerData;
  protected player!: Player;
  protected profile!: PlayerProfile;
  protected photoUrl!: string;

  public ngOnInit(): void {
    this.playerData = this.route.snapshot.data['playerData'] as PlayerData;
    this.player = this.playerData.player;
    this.profile = this.playerData.profile;
    this.photoUrl = `/players/${this.playersService.configName(this.player.name)}.png`;
  }
  protected getSocialIcon(url: string): string {
    if (url.includes('twitter.com')) return 'pi-twitter';
    if (url.includes('instagram.com')) return 'pi-instagram';
    if (url.includes('facebook.com')) return 'pi-facebook';
    if (url.includes('tiktok.com')) return 'pi-tiktok';
    if (url.includes('youtube.com') || url.includes('youtu.be')) return 'pi-youtube';
    if (url.includes('linkedin.com')) return 'pi-linkedin';

    return 'pi-globe';
  }

  protected getSocialLabel(url: string): string {
    if (url.includes('twitter.com')) return 'Twitter';
    if (url.includes('instagram.com')) return 'Instagram';
    if (url.includes('facebook.com')) return 'Facebook';
    if (url.includes('tiktok.com')) return 'TikTok';
    if (url.includes('youtube.com') || url.includes('youtu.be')) return 'YouTube';
    if (url.includes('linkedin.com')) return 'LinkedIn';

    return 'Website';
  }
}
