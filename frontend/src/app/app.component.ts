import { Component } from '@angular/core';
import { RegistroVisitaComponent } from './registro-visita/registro-visita.component';
import { ListaVisitasComponent } from './lista-visitas/lista-visitas.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RegistroVisitaComponent, ListaVisitasComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Centro Odontológico';
}
