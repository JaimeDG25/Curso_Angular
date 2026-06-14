import { Component,EventEmitter, Input, Output  } from '@angular/core';

@Component({
  selector: 'app-games',
  standalone: true,
  imports: [],
  template: `
    <h3>Los juegos favoritos de {{username}}</h3>
    <ul>
      @for (game of games; track game.id){
        <li (click)="fav(game.nombre)">{{ game.nombre}}</li>
      }
    </ul>
  `,
  styles: ``
})
export class GamesComponent {
  @Input() username='';
  @Output() addFavoriteEvent =new EventEmitter<string>();

  fav(gameName: string){
    this.addFavoriteEvent.emit(gameName)
    alert(`A ${this.username} le gusta jugar a ${gameName}`)
  }
  games=[
    {
      id:1,
      nombre: 'Unchartd'
    },
    {
      id:2,
      nombre: 'The last of us'
    }
    ,
    {
      id:3,
      nombre: 'Clash of clasn'
    }
  ]
}
