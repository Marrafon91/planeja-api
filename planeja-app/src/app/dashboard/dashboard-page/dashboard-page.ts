import { Component, inject, OnInit } from '@angular/core';
import { DashboardService } from '../dashboard-service';
import { Observable } from 'rxjs';
import { Dashboard, DespesaCategoriaResumo } from '../dados-dashboard';
import { Header } from '../../common/components/header/header';
import { CommonModule, DecimalPipe } from '@angular/common';

@Component({
  imports: [Header, CommonModule, DecimalPipe],
  selector: 'app-dashboard-page',
  styleUrl: './dashboard-page.css',
  templateUrl: './dashboard-page.html',
})
export class DashboardPage implements OnInit {
  service = inject(DashboardService);
  dashboard$!: Observable<Dashboard>;

  ngOnInit(): void {
    this.dashboard$ = this.service.obterDashBoardMesAtual();
  }

  percentual(valor: number, total: number): number {
    if (!total) {
      return 0;
    }

    const resultado = (valor / total) * 100;
    return Math.round(resultado);
  }

  maiorDespesaCategoria(despesas: DespesaCategoriaResumo[]): number {
    if (!despesas.length) {
      return 0;
    }

    return Math.max(...despesas.map((despesa) => despesa.valor));
  }
}
