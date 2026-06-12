import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { VisitasService } from '../visitas.service';

@Component({
  selector: 'app-registro-visita',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './registro-visita.component.html',
  styleUrl: './registro-visita.component.css'
})
export class RegistroVisitaComponent {
  form: FormGroup;
  mensajeExito = '';
  mensajeError = '';
  enviando = false;

  constructor(private fb: FormBuilder, private visitasService: VisitasService) {
    this.form = this.fb.group({
      nombre: ['', [Validators.required]],
      motivo: ['', [Validators.required]]
    });
  }

  get nombre() {
    return this.form.get('nombre');
  }

  get motivo() {
    return this.form.get('motivo');
  }

  onSubmit(): void {
    this.mensajeError = '';

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.enviando = true;
    this.visitasService.crearVisita(this.form.value).subscribe({
      next: () => {
        this.enviando = false;
        this.form.reset();
        this.mensajeExito = '¡Visita registrada con éxito!';
        // La lista se recarga al notificar el registro.
        this.visitasService.notificarVisitaRegistrada();
        // El mensaje de éxito desaparece tras 3 segundos.
        setTimeout(() => (this.mensajeExito = ''), 3000);
      },
      error: (err) => {
        this.enviando = false;
        this.mensajeError =
          err?.error?.error || 'Ocurrió un error al registrar la visita. Intenta nuevamente.';
      }
    });
  }
}
