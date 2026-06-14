import { Component } from '@angular/core';
import { GamesComponent } from "../../games/games.component";

@Component({
  selector: 'app-componente2',
  standalone: true,
  imports: [GamesComponent],
  templateUrl: './componente2.component.html',
  styleUrl: './componente2.component.css'
})
export class Componente2Component {
  usuario='hola'
  favGame='';
  getFavorite(gameName: string){
    this.favGame=gameName;
  }
}
