import { ChangeDetectionStrategy, Component } from '@angular/core';
import { provideNativeDateAdapter } from '@angular/material/core';

import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatOptionModule } from '@angular/material/core';
import { FormsModule } from '@angular/forms';

type Periodicidad = "semanal" | "quincenal" | "mensual" | "anual";

interface PlanPagoInput {
  montoTotal: number;
  numeroPagos: number;
  periodicidad: Periodicidad;
  fechaInicio: Date;
}

interface Pago {
  numeroPago: number;
  fechaPago: Date;
  montoPago: number;
}

@Component({
  standalone: true,
  selector: 'app-calculator.component',
  providers: [provideNativeDateAdapter()],
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatOptionModule,
    FormsModule,
],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './calculator.component.html',
  styleUrl: './calculator.component.css',
})
export class CalculatorComponent {

  // Propiedades para el formulario
  montoTotal: number = 0;
  numeroPagos: number = 0;
  periodicidad: Periodicidad = "mensual";
  fechaInicio: Date = new Date();

  pagos: Pago[] = [];

  generar() {
    const plan: PlanPagoInput = {
      montoTotal: this.montoTotal,
      numeroPagos: this.numeroPagos,
      periodicidad: this.periodicidad,
      fechaInicio: this.fechaInicio
    };

    this.pagos = this.generarPlanPagos(plan);
  }

  generarPlanPagos(plan: PlanPagoInput): Pago[] {
    const { montoTotal, numeroPagos, periodicidad, fechaInicio } = plan;
    const pagos: Pago[] = [];
    const montoBase = parseFloat((montoTotal / numeroPagos).toFixed(2));
    let fecha = new Date(fechaInicio);

    for (let i = 1; i <= numeroPagos; i++) {
      let montoPago = montoBase;

      if (i === numeroPagos) {
        const sumaAnterior = pagos.reduce((sum, p) => sum + p.montoPago, 0);
        montoPago = parseFloat((montoTotal - sumaAnterior).toFixed(2));
      }

      pagos.push({
        numeroPago: i,
        fechaPago: new Date(fecha),
        montoPago
      });

      switch (periodicidad) {
        case "semanal":
          fecha.setDate(fecha.getDate() + 7);
          break;
        case "quincenal":
          fecha.setDate(fecha.getDate() + 15);
          break;
        case "mensual":
          fecha.setMonth(fecha.getMonth() + 1);
          break;
        case "anual":
          fecha.setFullYear(fecha.getFullYear() + 1);
          break;
      }
    }

    return pagos;
  }

}
