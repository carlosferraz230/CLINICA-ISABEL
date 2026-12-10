import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

// Components
import { InicioComponent } from '../../../../admin/feactures-modules/inicio-component/inicio-component';

@Component({
  imports: [
    CommonModule,
    RouterLink,
    RouterLinkActive,
    InicioComponent,
  ],
  selector: 'app-top-bar-component',
  styleUrl: './top-bar-component.scss',
  templateUrl: './top-bar-component.html',
})
export class TopBarComponent {
  phoneNumber: string = '931585294';
  whatsappNumber: string = '925192810';
  mobileMenuOpen: boolean = false;

  toggleMobileMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen = false;
  }
}