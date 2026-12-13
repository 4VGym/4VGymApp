import { Component, input, output } from '@angular/core';
import { ActivityModel } from '../../models/Activity';
import { Bloque } from '../bloques';

const LOGOS: Record<string, string> = {
  BodyPump: '🏋️',
  Spinning: '🚴',
  Pilates: '🧘',
  Zumba: '💃',
};

@Component({
  selector: 'app-tarjeta-actividad',
  templateUrl: './tarjeta-actividad.html',
  styleUrl: './tarjeta-actividad.scss',
})
export class TarjetaActividad {
  protected logos = LOGOS;
  bloque = input.required<Bloque>();
  actividad = input<ActivityModel>();
  anadir = output<Bloque>();
  editar = output<ActivityModel>();
  borrar = output<ActivityModel>();
}
