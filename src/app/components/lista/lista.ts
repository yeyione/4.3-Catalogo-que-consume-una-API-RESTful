import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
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
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private peticion?: Subscription;

  personajes = signal<Personaje[]>([]);
  cargando = signal(true);
  error = signal('');

  // Extras: paginación y buscador
  pagina = signal(1);
  info = signal<InfoPaginacion | null>(null);
  busqueda = signal('');

  ngOnInit(): void {
    // Cada vez que cambian los query params (?pagina=2&name=rick) se recarga la lista
    this.route.queryParamMap.subscribe((params) => {
      this.pagina.set(Number(params.get('pagina')) || 1);
      this.busqueda.set(params.get('name') ?? '');
      this.cargar();
    });
  }

  cargar(): void {
    this.cargando.set(true);
    this.error.set('');

    // Cancela la petición anterior si todavía no terminaba
    this.peticion?.unsubscribe();

    this.peticion = this.api.getAll(this.pagina(), this.busqueda()).subscribe({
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
      this.irAPagina(this.pagina() - 1);
    }
  }

  siguiente(): void {
    if (this.info()?.next) {
      this.irAPagina(this.pagina() + 1);
    }
  }

  buscar(texto: string): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { name: texto.trim() || null, pagina: 1 },
      queryParamsHandling: 'merge',
    });
  }

  private irAPagina(n: number): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { pagina: n },
      queryParamsHandling: 'merge',
    });
  }
}
