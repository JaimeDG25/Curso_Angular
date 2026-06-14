import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Validators, FormGroup, FormControl, ReactiveFormsModule, NonNullableFormBuilder } from '@angular/forms';

@Component({
  selector: 'app-prueba',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './prueba.component.html',
  styleUrl: './prueba.component.css'
})
export class PruebaComponent {
  form = new FormGroup({
    usuario: new FormControl('', Validators.required),
    contrasena: new FormControl('', {validators:[Validators.required, Validators.minLength(10)]}),
    correo: new FormControl('', {validators:[Validators.required, Validators.email]}),
    nombre: new FormControl('', Validators.required),
    apellido: new FormControl('', Validators.required)
  });

  onSubmit() {
    const usuario = this.form.get('usuario')?.value;
    alert("Bienvenido "+usuario);
  }
}
