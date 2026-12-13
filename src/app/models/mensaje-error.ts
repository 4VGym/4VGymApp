import { HttpErrorResponse } from '@angular/common/http';

export function mensajeError(error: HttpErrorResponse): string {
  return error.error?.description ?? 'No se ha podido conectar con la API';
}
