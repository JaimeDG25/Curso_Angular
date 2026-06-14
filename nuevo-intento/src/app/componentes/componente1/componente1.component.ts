import { Component } from '@angular/core';

@Component({
  selector: 'app-componente1',
  standalone: true,
  imports: [],
  templateUrl: './componente1.component.html',
  styleUrl: './componente1.component.css'
})
export class Componente1Component {
  usuario='Mondongo';
  islogin=false;
  favGame='';

  getFavorite(gameName: string){
    this.favGame=gameName;
  }

  greet(){
    alert('Hola !!!!!'+this.usuario);
  }
}
