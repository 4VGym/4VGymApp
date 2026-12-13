import { Component, computed, input, output, signal } from '@angular/core';
import { MonitorModel } from '../../models/Monitor';
import { TarjetaMonitor } from '../tarjeta-monitor/tarjeta-monitor';

@Component({
  selector: 'app-lista-monitores',
  imports: [TarjetaMonitor],
  templateUrl: './lista-monitores.html',
})
export class ListaMonitores {
  monitores = input.required<MonitorModel[]>();
  editar = output<MonitorModel>();
  borrar = output<MonitorModel>();

  private posicion = signal(0);
  protected inicio = computed(() => (this.posicion() < this.monitores().length ? this.posicion() : 0));
  protected visibles = computed(() => this.monitores().slice(this.inicio(), this.inicio() + 3));

  protected mover(paso: number): void {
    this.posicion.set(this.inicio() + paso);
  }
}
