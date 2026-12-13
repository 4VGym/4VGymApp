import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, computed, signal } from '@angular/core';
import { mensajeError } from '../models/mensaje-error';
import { MonitorModel } from '../models/Monitor';
import { ActivityService } from '../services/activity-service';
import { MonitorService } from '../services/monitor-service';
import { Buscador } from './buscador/buscador';
import { FormularioMonitor } from './formulario-monitor/formulario-monitor';
import { ListaMonitores } from './lista-monitores/lista-monitores';

@Component({
  selector: 'app-monitores',
  imports: [Buscador, ListaMonitores, FormularioMonitor],
  templateUrl: './monitores.html',
  styleUrl: './monitores.scss',
})
export class Monitores implements OnInit {
  monitores = signal<MonitorModel[]>([]);
  texto = signal('');
  filtrados = computed(() => {
    const texto = this.texto().trim().toLowerCase();
    return this.monitores().filter((monitor) => monitor.name.toLowerCase().includes(texto));
  });
  formularioAbierto = signal(false);
  seleccionado = signal<MonitorModel | undefined>(undefined);
  error = signal('');

  constructor(
    private monitorService: MonitorService,
    private activityService: ActivityService,
  ) {}

  ngOnInit(): void {
    this.monitorService.listarMonitores().subscribe({
      next: (monitores) => this.monitores.set(monitores),
      error: (error) => this.mostrarError(error),
    });
  }

  abrirFormulario(monitor?: MonitorModel): void {
    this.error.set('');
    this.seleccionado.set(monitor);
    this.formularioAbierto.set(true);
  }

  cerrarFormulario(): void {
    this.error.set('');
    this.formularioAbierto.set(false);
  }

  guardar(monitor: MonitorModel): void {
    const peticion =
      monitor.id === undefined
        ? this.monitorService.anadirMonitor(monitor)
        : this.monitorService.editarMonitor(monitor.id, monitor);
    peticion.subscribe({
      next: (guardado) => {
        this.monitores.update((lista) =>
          monitor.id === undefined
            ? [...lista, guardado]
            : lista.map((actual) => (actual.id === monitor.id ? guardado : actual)),
        );
        this.cerrarFormulario();
      },
      error: (error) => this.mostrarError(error),
    });
  }

  borrar(monitor: MonitorModel): void {
    this.error.set('');
    this.activityService.listarActividades().subscribe({
      next: (actividades) => {
        const ocupado = actividades.some((actividad) => actividad.monitors.some((m) => m.id === monitor.id));
        if (ocupado) {
          this.error.set(`No se puede borrar a ${monitor.name}: tiene actividades asignadas`);
          return;
        }
        this.monitorService.borrarMonitor(monitor.id!).subscribe({
          next: () => this.monitores.update((lista) => lista.filter((actual) => actual.id !== monitor.id)),
          error: (error) => this.mostrarError(error),
        });
      },
      error: (error) => this.mostrarError(error),
    });
  }

  private mostrarError(error: HttpErrorResponse): void {
    this.error.set(mensajeError(error));
  }
}
