import { Component, OnInit, inject } from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

import { RouterLink } from '@angular/router';

import { RaiaResponse } from '../../core/models/raia-response';

import { PageResponse } from '../../core/models/page-response';

import { RaiaService } from '../../core/services/raia.service';

import { RaiaListComponent } from './components/raia-list/raia-list';

@Component({
  selector: 'app-raias',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, RaiaListComponent],
  templateUrl: './raias.html',
  styleUrl: './raias.scss',
})
export class RaiasComponent implements OnInit {
  private readonly raiaService = inject(RaiaService);

  raias: RaiaResponse[] = [];

  termoPesquisa = '';

  paginaAtual = 0;

  itensPorPagina = 10;

  totalPaginas = 0;

  totalElementos = 0;

  ngOnInit(): void {
    this.carregarRaias();
  }

  private carregarRaias(): void {
    this.raiaService
      .listar(this.paginaAtual, this.itensPorPagina, this.termoPesquisa)
      .subscribe((response: PageResponse<RaiaResponse>) => {
        this.raias = response.content;
        this.totalPaginas = response.totalPages;
        this.totalElementos = response.totalElements;
      });
  }

  pesquisar(): void {
    this.paginaAtual = 0;
    this.carregarRaias();
  }

  paginaAnterior(): void {
    if (this.paginaAtual > 0) {
      this.paginaAtual--;
      this.carregarRaias();
    }
  }

  proximaPagina(): void {
    if (this.paginaAtual < this.totalPaginas - 1) {
      this.paginaAtual++;
      this.carregarRaias();
    }
  }
}
