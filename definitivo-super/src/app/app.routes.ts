import { Routes } from '@angular/router';
import { Pagina1Component } from './navegacion/pagina1/pagina1.component';
import { Pagina2Component } from './navegacion/pagina2/pagina2.component';
import { DefaultComponent } from './navegacion/default/default.component';

export const routes: Routes = [
    //NUESTRAS RUTAS PARA LAS DEMAS PAGINAS QUE ESTAMOS CONTENPLANDO
    {path:'default',component:DefaultComponent},
    {path:'pagina1',component:Pagina1Component},
    {path:'pagina2',component:Pagina2Component},
    {path: '',redirectTo:'default',pathMatch:'full'},
];
