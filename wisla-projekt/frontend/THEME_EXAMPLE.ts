// // PRZYKŁAD - Jak użyć w navbarze lub dowolnym komponencie

// import { Component, inject } from '@angular/core';
// import { ThemeService } from '../../services/theme.service';
// import { ButtonModule } from 'primeng/button';

// @Component({
//   selector: 'app-example',
//   standalone: true,
//   imports: [ButtonModule],
//   template: `
//     <p-button
//       [icon]="themeService.isDarkMode() ? 'pi pi-sun' : 'pi pi-moon'"
//       (onClick)="themeService.toggleTheme()"
//       [rounded]="true"
//       [text]="true"
//       severity="secondary"
//     />
//   `,
// })
// export class ExampleComponent {
//   themeService = inject(ThemeService);
// }
