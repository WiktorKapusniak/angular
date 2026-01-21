import { Component, inject, OnInit } from '@angular/core';
import { MenubarModule } from 'primeng/menubar';
import { ToggleSwitchModule } from 'primeng/toggleswitch';
import { FormsModule } from '@angular/forms';
import { NgClass } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-navbar',
  imports: [MenubarModule, ToggleSwitchModule, FormsModule, NgClass],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent implements OnInit {
  private authService = inject(AuthService);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  public items: any[] = [
    {
      label: 'Home',
      icon: 'pi pi-home',
      routerLink: '/home',
    },
    {
      label: 'Mecze',
      icon: 'pi pi-calendar',
      routerLink: '/matches',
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
  public isDarkMode: boolean = false;

  public ngOnInit(): void {
    const darkMode = localStorage.getItem('darkMode') === 'true';
    this.isDarkMode = darkMode;

    if (darkMode) {
      document.documentElement.classList.add('dark-mode');
    }
  }

  public toggleDarkMode(): void {
    document.documentElement.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', this.isDarkMode.toString());
  }
  public logout(): void {
    this.authService.logout();
  }
}
