import { Routes } from '@angular/router';

// Rotas
import { PublicLayout } from './layouts/public-layout/public-layout/public-layout';
import { InicioComponent } from './admin/feactures-modules/inicio-component/inicio-component';

export const routes: Routes = [
  {
    path: '',
    component: PublicLayout,
    children: [

  
      // Adicione aqui os seus componentes/páginas públicas
      // { path: '', component: HomeComponent }
    ]
  },
  { path: '**', redirectTo: '' }
];