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

  formatarMoeda(valor: number): string {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(
      valor || 0,
    );
  }

  formatarMes(mes: string): string {
    if (!mes) {
      return '';
    }
    const [ano, numeroMes] = mes.split('-').map(Number);
    const data = new Date(ano, numeroMes - 1, 1);
    return new Intl.DateTimeFormat('pt-BR', {
      month: 'long',
      year: 'numeric',
    }).format(data);
  }
}
