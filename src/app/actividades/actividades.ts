import { DatePipe, TitleCasePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, computed, linkedSignal, signal } from '@angular/core';
import { ActivityModel } from '../models/Activity';
import { ActivityNewModel } from '../models/ActivityNew';
import { ActivityTypeModel } from '../models/ActivityType';
import { mensajeError } from '../models/mensaje-error';
import { MonitorModel } from '../models/Monitor';
import { ActivityService } from '../services/activity-service';
import { ActivityTypeService } from '../services/activity-type-service';
import { MonitorService } from '../services/monitor-service';
import { Bloque } from './bloques';
import { moverMes, semanasDelMes } from './calendario';
import { FormularioActividad } from './formulario-actividad/formulario-actividad';
import { Horario } from './horario/horario';

function hoy(): string {
  const ahora = new Date();
  const local = new Date(ahora.getTime() - ahora.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

@Component({
  selector: 'app-actividades',
  imports: [DatePipe, TitleCasePipe, Horario, FormularioActividad],
  templateUrl: './actividades.html',
  styleUrl: './actividades.scss',
})
export class Actividades implements OnInit {
  fecha = signal(hoy());
  actividades = signal<ActivityModel[]>([]);
  tipos = signal<ActivityTypeModel[]>([]);
  monitores = signal<MonitorModel[]>([]);
  bloque = signal<Bloque | undefined>(undefined);
  seleccionada = signal<ActivityModel | undefined>(undefined);
  error = signal('');
  elegido = linkedSignal(() => this.fecha());
  mes = linkedSignal(() => this.fecha().slice(0, 7));
  semanas = computed(() => semanasDelMes(this.mes()));
  protected diasSemana = ['D', 'L', 'M', 'X', 'J', 'V', 'S'];

  constructor(
    private activityService: ActivityService,
    private activityTypeService: ActivityTypeService,
    private monitorService: MonitorService,
  ) {}

  ngOnInit(): void {
    this.activityTypeService.listarTipos().subscribe({
      next: (tipos) => this.tipos.set(tipos),
      error: (error) => this.mostrarError(error),
    });
    this.monitorService.listarMonitores().subscribe({
      next: (monitores) => this.monitores.set(monitores),
      error: (error) => this.mostrarError(error),
    });
    this.cargar();
  }

  cambiarFecha(fecha: string): void {
    if (!fecha) {
      return;
    }
    this.fecha.set(fecha);
    this.actividades.set([]);
    this.cargar();
  }

  cancelarFecha(): void {
    this.elegido.set(this.fecha());
    this.mes.set(this.fecha().slice(0, 7));
  }

  cambiarMes(paso: number): void {
    this.mes.set(moverMes(this.mes(), paso));
  }

  abrirNueva(bloque: Bloque): void {
    this.error.set('');
    this.seleccionada.set(undefined);
    this.bloque.set(bloque);
  }

  abrirEdicion(actividad: ActivityModel): void {
    this.error.set('');
    this.seleccionada.set(actividad);
    this.bloque.set({ inicio: actividad.date_start.slice(11, 16), fin: actividad.date_end.slice(11, 16) });
  }

  cerrarFormulario(): void {
    this.error.set('');
    this.bloque.set(undefined);
  }

  guardar(actividad: ActivityNewModel): void {
    const peticion =
      actividad.id === undefined
        ? this.activityService.anadirActividad(actividad)
        : this.activityService.editarActividad(actividad.id, actividad);
    peticion.subscribe({
      next: (guardada) => {
        this.actividades.update((lista) => [...lista.filter((actual) => actual.id !== actividad.id), guardada]);
        this.cerrarFormulario();
      },
      error: (error) => this.mostrarError(error),
    });
  }

  borrar(actividad: ActivityModel): void {
    this.error.set('');
    this.activityService.borrarActividad(actividad.id).subscribe({
      next: () => this.actividades.update((lista) => lista.filter((actual) => actual.id !== actividad.id)),
      error: (error) => this.mostrarError(error),
    });
  }

  private cargar(): void {
    this.activityService.listarActividades(this.fecha()).subscribe({
      next: (actividades) => this.actividades.set(actividades),
      error: (error) => this.mostrarError(error),
    });
  }

  private mostrarError(error: HttpErrorResponse): void {
    this.error.set(mensajeError(error));
  }
}
