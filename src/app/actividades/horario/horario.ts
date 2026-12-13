import { DatePipe, TitleCasePipe, registerLocaleData } from '@angular/common';
import localeEs from '@angular/common/locales/es';
import { Component, input, output } from '@angular/core';
import { ActivityModel } from '../../models/Activity';
import { BLOQUES, Bloque } from '../bloques';
import { TarjetaActividad } from '../tarjeta-actividad/tarjeta-actividad';

registerLocaleData(localeEs);

@Component({
  selector: 'app-horario',
  imports: [DatePipe, TitleCasePipe, TarjetaActividad],
  templateUrl: './horario.html',
})
export class Horario {
  fecha = input.required<string>();
  actividades = input.required<ActivityModel[]>();
  cambiarFecha = output<string>();
  anadir = output<Bloque>();
  editar = output<ActivityModel>();
  borrar = output<ActivityModel>();

  protected bloques = BLOQUES;

  protected actividadDe(bloque: Bloque): ActivityModel | undefined {
    return this.actividades().find((actividad) => actividad.date_start.includes(bloque.inicio));
  }

  mover(dias: number): void {
    const dia = new Date(`${this.fecha()}T00:00:00Z`);
    dia.setUTCDate(dia.getUTCDate() + dias);
    this.cambiarFecha.emit(dia.toISOString().slice(0, 10));
  }
}
