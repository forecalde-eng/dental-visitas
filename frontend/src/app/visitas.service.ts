import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, Subject } from 'rxjs';

export interface Visita {
  id: string;
  nombre: string;
  motivo: string;
  created_at: string;
}

export interface NuevaVisita {
  nombre: string;
  motivo: string;
}

@Injectable({ providedIn: 'root' })
export class VisitasService {
  private readonly apiUrl = 'http://localhost:3000/visitas';

  // Emite cada vez que se registra una visita, para que la lista se recargue.
  private visitaRegistradaSource = new Subject<void>();
  visitaRegistrada$ = this.visitaRegistradaSource.asObservable();

  constructor(private http: HttpClient) {}

  notificarVisitaRegistrada(): void {
    this.visitaRegistradaSource.next();
  }

  obtenerVisitas(): Observable<Visita[]> {
    return this.http.get<Visita[]>(this.apiUrl);
  }

  crearVisita(visita: NuevaVisita): Observable<Visita> {
    return this.http.post<Visita>(this.apiUrl, visita);
  }
}
