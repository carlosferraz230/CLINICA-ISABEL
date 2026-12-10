import { Component, inject } from '@angular/core';

import { CompanyService } from '../../../shared/api/services/company-service';

@Component({
  imports: [],
  selector: 'app-company-component',
  styleUrl: './company-component.scss',
  templateUrl: './company-component.html',
})
export class CompanyComponent {

  private company = inject(CompanyService)
}
