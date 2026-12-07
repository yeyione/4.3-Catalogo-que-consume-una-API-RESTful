import { Component, OnInit, inject, signal } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { InfoPaginacion, Personaje } from '../../interfaces/personaje.interface';
import { Tarjeta } from '../tarjeta/tarjeta';

@Component({
  selector: 'app-lista',
  imports: [Tarjeta],
  templateUrl: './lista.html',
  styleUrl: './lista.css',
})
export class Lista implements OnInit {
  private api = inject(ApiService);

  personajes = signal<Personaje[]>([]);
  cargando = signal(true);
  error = signal('');

  // Extras: paginación y buscador
  pagina = signal(1);
  info = signal<InfoPaginacion | null>(null);
  busqueda = signal('');

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.cargando.set(true);
    this.error.set('');

    this.api.getAll(this.pagina(), this.busqueda()).subscribe({
      next: (respuesta) => {
        this.personajes.set(respuesta.results);
        this.info.set(respuesta.info);
        this.cargando.set(false);
      },
      error: (err: Error) => {
        this.error.set(err.message);
        this.cargando.set(false);
      },
    });
  }

  anterior(): void {
    if (this.info()?.prev) {
      this.pagina.update((p) => p - 1);
      this.cargar();
    }
  }

  siguiente(): void {
    if (this.info()?.next) {
      this.pagina.update((p) => p + 1);
      this.cargar();
    }
  }

  buscar(texto: string): void {
    this.busqueda.set(texto);
    this.pagina.set(1);
    this.cargar();
  }
}
