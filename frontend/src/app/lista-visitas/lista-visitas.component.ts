import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { Visita, VisitasService } from '../visitas.service';

@Component({
  selector: 'app-lista-visitas',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lista-visitas.component.html',
  styleUrl: './lista-visitas.component.css'
})
export class ListaVisitasComponent implements OnInit, OnDestroy {
  visitas: Visita[] = [];
  cargando = false;
  error = '';

  private sub?: Subscription;

  constructor(private visitasService: VisitasService) {}

  ngOnInit(): void {
    this.cargarVisitas();
    // Recargar automáticamente cada vez que se registra una visita.
    this.sub = this.visitasService.visitaRegistrada$.subscribe(() => this.cargarVisitas());
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  cargarVisitas(): void {
    this.cargando = true;
    this.error = '';
    this.visitasService.obtenerVisitas().subscribe({
      next: (data) => {
        this.visitas = data;
        this.cargando = false;
      },
      error: () => {
        this.error = 'No se pudieron cargar las visitas.';
        this.cargando = false;
      }
    });
  }
}
