import { Component, OnInit, input, output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Modal } from '../../modal/modal';
import { MonitorModel } from '../../models/Monitor';

@Component({
  selector: 'app-formulario-monitor',
  imports: [ReactiveFormsModule, Modal],
  templateUrl: './formulario-monitor.html',
})
export class FormularioMonitor implements OnInit {
  monitor = input<MonitorModel>();
  error = input('');
  guardar = output<MonitorModel>();
  cancelar = output<void>();

  formulario = new FormGroup({
    name: new FormControl('', Validators.required),
    email: new FormControl('', [Validators.required, Validators.email]),
    phone: new FormControl('', [Validators.required, Validators.pattern('[0-9]{9}')]),
  });

  ngOnInit(): void {
    this.formulario.patchValue(this.monitor() ?? {});
  }

  protected incorrecto(campo: string): boolean {
    const control = this.formulario.get(campo)!;
    return control.invalid && control.touched;
  }

  protected enviar(): void {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }
    const { name, email, phone } = this.formulario.value;
    this.guardar.emit(new MonitorModel(name!, email!, phone!, this.monitor()?.photo ?? '', this.monitor()?.id));
  }
}
