import { Component } from '@angular/core';
import { Persona } from './model/persona';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'proy019';
  // nombre: string = "Angela";
  // apellido: string = "Ruiz";

  personas: Persona[] = [
    { id: 1, nombre: "Angela", apellido: "Ruiz" },
    { id: 2, nombre: "Juan", apellido: "Perez" },
    { id: 3, nombre: "Maria", apellido: "Gomez" }
  ]

  persona: Persona = this.personas[0];
  // persona: Persona = { id: 3, nombre: 'Maria', apellido: 'Gomez' };
}
