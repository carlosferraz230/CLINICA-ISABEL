import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-inicio-component',
  styleUrl: './inicio-component.scss',
  templateUrl: './inicio-component.html',
})
export class InicioComponent {
  numberPeopleFamily: number = 2384855;

  get formattedNumber(): string {
    return this.numberPeopleFamily.toLocaleString('pt-PT');
  }

  onImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.classList.add('is-hidden');
  }
}