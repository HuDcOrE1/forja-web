import { Component, OnInit, inject } from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

import { RouterLink } from '@angular/router';

import { AgendamentoResponse } from '../../core/models/agendamento-response';

import { PageResponse } from '../../core/models/page-response';

import { AgendamentoService } from '../../core/services/agendamento.service';

import { AgendamentoListComponent } from './components/agendamento-list/agendamento-list';

@Component({
  selector: 'app-agendamentos',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, AgendamentoListComponent],
  templateUrl: './agendamentos.html',
  styleUrl: './agendamentos.scss',
})
export class AgendamentosComponent implements OnInit {
  private readonly agendamentoService = inject(AgendamentoService);

  agendamentos: AgendamentoResponse[] = [];

  termoPesquisa = '';

  paginaAtual = 0;

  itensPorPagina = 10;

  totalPaginas = 0;

  totalElementos = 0;

  ngOnInit(): void {
    this.carregarAgendamentos();
  }

  private carregarAgendamentos(): void {
    this.agendamentoService
      .listar(this.paginaAtual, this.itensPorPagina, this.termoPesquisa)
      .subscribe((response: PageResponse<AgendamentoResponse>) => {
        this.agendamentos = response.content;
        this.totalPaginas = response.totalPages;
        this.totalElementos = response.totalElements;
      });
  }

  pesquisar(): void {
    this.paginaAtual = 0;
    this.carregarAgendamentos();
  }

  paginaAnterior(): void {
    if (this.paginaAtual > 0) {
      this.paginaAtual--;
      this.carregarAgendamentos();
    }
  }

  proximaPagina(): void {
    if (this.paginaAtual < this.totalPaginas - 1) {
      this.paginaAtual++;
      this.carregarAgendamentos();
    }
  }
}
