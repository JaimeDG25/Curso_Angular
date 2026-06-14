import { Routes } from '@angular/router';
import { Navegacion1Component } from './navegacion/navegacion1/navegacion1.component';
import { Navegacion2Component } from './navegacion/navegacion2/navegacion2.component';
import { DefaultComponent } from './navegacion/default/default.component';

export const routes: Routes = [
    //NUESTRAS RUTAS PARA LAS DEMAS PAGINAS QUE ESTAMOS CONTENPLANDO
    {path:'default',component:DefaultComponent},
    {path:'navegacion1',component:Navegacion1Component},
    {path:'navegacion2',component:Navegacion2Component},
    {path: '',redirectTo:'default',pathMatch:'full'},
];
