import { Component, inject, OnInit, signal } from '@angular/core';
import { MenubarModule } from 'primeng/menubar';
import { ToggleSwitchModule } from 'primeng/toggleswitch';
import { FormsModule } from '@angular/forms';
import { NgClass } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { MenuItem } from 'primeng/api';

@Component({
  selector: 'app-navbar',
  imports: [MenubarModule, ToggleSwitchModule, FormsModule, NgClass],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent implements OnInit {
  private authService = inject(AuthService);
  public items: MenuItem[] = [
    {
      label: 'Home',
      icon: 'pi pi-home',
      routerLink: '/home',
    },
    {
      label: 'Sklep',
      icon: 'pi pi-shopping-cart',
      url: 'https://sklep.wisla-plock.pl/',
      target: '_blank',
    },
    {
      label: 'Bilety',
      icon: 'pi pi-calendar',
      url: 'https://bilety.wisla-plock.pl/',
      target: '_blank',
    },
    {
      label: 'Profil',
      icon: 'pi pi-user',
      routerLink: '/profile',
    },
    {
      label: 'Wyloguj',
      icon: 'pi pi-sign-out',
      command: () => this.logout(),
    },
  ];
  protected isDarkMode = signal<boolean>(false);
  protected navbarLogin = this.authService.navbarLogin;
  public ngOnInit(): void {
    const darkMode = localStorage.getItem('darkMode') === 'true';
    this.isDarkMode.set(darkMode);

    if (darkMode) {
      document.documentElement.classList.add('dark-mode');
    }
  }

  protected toggleDarkMode(): void {
    document.documentElement.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', this.isDarkMode.toString());
  }
  protected logout(): void {
    this.authService.logout();
  }
}
