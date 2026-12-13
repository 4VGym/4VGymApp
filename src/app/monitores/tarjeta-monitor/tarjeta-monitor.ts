import { Component, input, output } from '@angular/core';
import { MonitorModel } from '../../models/Monitor';

@Component({
  selector: 'app-tarjeta-monitor',
  templateUrl: './tarjeta-monitor.html',
})
export class TarjetaMonitor {
  monitor = input.required<MonitorModel>();
  editar = output<MonitorModel>();
  borrar = output<MonitorModel>();
}
