import { Component, output } from '@angular/core';

@Component({
  selector: 'app-buscador',
  templateUrl: './buscador.html',
})
export class Buscador {
  buscar = output<string>();
}
