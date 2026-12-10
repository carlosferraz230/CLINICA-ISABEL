import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-footer-component',
  styleUrl: './footer-component.scss',
  templateUrl: './footer-component.html',
})
export class FooterComponent {
  technicalDirector: string = 'Teresa Ferraz';
  address: string = 'Nova Vida, Rua 51, Edifício E207, 5º Andar, Porta 21';
  qualifiedRegist: number = 536783;
  registNationalPlace: number = 2562992;

  cazengaUnit: string = 'Zona 19, Vila Flor, Cazenga';
  vianaUnit: string = 'Estalagem, Zona 22, Rua 33';
  timeOpen: string = 'Seg a Sex: 07h30 às 20h00 | Sáb: 08h00 às 14h00';

  phoneNumber: string = '931585294';
  whatsappNumber: string = '925192810';
  email: string = 'clinicaisabel@gmail.com';
}