export function semanasDelMes(mes: string): string[][] {
  const [anio, numero] = mes.split('-').map(Number);
  const hueco = new Date(Date.UTC(anio, numero - 1, 1)).getUTCDay();
  const total = new Date(Date.UTC(anio, numero, 0)).getUTCDate();
  return Array.from({ length: Math.ceil((hueco + total) / 7) }, (_, i) =>
    Array.from({ length: 7 }, (_, j) =>
      new Date(Date.UTC(anio, numero - 1, i * 7 + j + 1 - hueco)).toISOString().slice(0, 10),
    ),
  );
}

export function moverMes(mes: string, paso: number): string {
  const [anio, numero] = mes.split('-').map(Number);
  return new Date(Date.UTC(anio, numero - 1 + paso, 1)).toISOString().slice(0, 7);
}
