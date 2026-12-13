import { Component, OnInit, input, output, signal } from '@angular/core';
import { Modal } from '../../modal/modal';
import { ActivityModel } from '../../models/Activity';
import { ActivityNewModel } from '../../models/ActivityNew';
import { ActivityTypeModel } from '../../models/ActivityType';
import { MonitorModel } from '../../models/Monitor';
import { Bloque } from '../bloques';

@Component({
  selector: 'app-formulario-actividad',
  imports: [Modal],
  templateUrl: './formulario-actividad.html',
})
export class FormularioActividad implements OnInit {
  tipos = input.required<ActivityTypeModel[]>();
  monitores = input.required<MonitorModel[]>();
  fecha = input.required<string>();
  bloque = input.required<Bloque>();
  actividad = input<ActivityModel>();
  error = input('');
  guardar = output<ActivityNewModel>();
  cancelar = output<void>();

  protected tipo = signal(0);
  protected elegidos = signal<number[]>([]);
  protected aviso = signal('');

  ngOnInit(): void {
    const actividad = this.actividad();
    if (actividad) {
      this.tipo.set(actividad.activity_type.id);
      this.elegidos.set(actividad.monitors.map((monitor) => monitor.id!));
    }
  }

  protected elegirTipo(id: number): void {
    const tipo = this.tipos().find((actual) => actual.id === id)!;
    this.tipo.set(id);
    this.elegidos.set(Array(tipo['number-monitors']).fill(0));
  }

  protected elegirMonitor(posicion: number, id: number): void {
    this.elegidos.update((lista) => lista.map((actual, i) => (i === posicion ? id : actual)));
  }

  protected enviar(): void {
    const monitores = this.elegidos();
    if (!this.tipo() || monitores.includes(0)) {
      this.aviso.set('Elige el tipo de actividad y todos los monitores');
      return;
    }
    if (new Set(monitores).size !== monitores.length) {
      this.aviso.set('No se puede repetir un monitor');
      return;
    }
    this.aviso.set('');
    this.guardar.emit(
      new ActivityNewModel(
        this.tipo(),
        monitores,
        `${this.fecha()}T${this.bloque().inicio}:00`,
        `${this.fecha()}T${this.bloque().fin}:00`,
        this.actividad()?.id,
      ),
    );
  }
}
