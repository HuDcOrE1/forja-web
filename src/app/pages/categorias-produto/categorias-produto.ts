import { Component, OnInit, inject } from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

import { RouterLink } from '@angular/router';

import { CategoriaProdutoResponse } from '../../core/models/categoria-produto-response';

import { PageResponse } from '../../core/models/page-response';

import { CategoriaListComponent } from './components/categoria-list/categoria-list';
import { CategoriaProdutoService } from '../../core/services/categoria-produto';

@Component({
  selector: 'app-categorias-produto',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, CategoriaListComponent],
  templateUrl: './categorias-produto.html',
  styleUrl: './categorias-produto.scss',
})
export class CategoriasProdutoComponent implements OnInit {
  private readonly categoriaService = inject(CategoriaProdutoService);

  categorias: CategoriaProdutoResponse[] = [];

  termoPesquisa = '';

  paginaAtual = 0;

  itensPorPagina = 10;

  totalPaginas = 0;

  totalElementos = 0;

  ngOnInit(): void {
    this.carregarCategorias();
  }

  private carregarCategorias(): void {
    this.categoriaService
      .listar(this.paginaAtual, this.itensPorPagina, this.termoPesquisa)
      .subscribe((response: PageResponse<CategoriaProdutoResponse>) => {
        this.categorias = response.content;
        this.totalPaginas = response.totalPages;
        this.totalElementos = response.totalElements;
      });
  }

  pesquisar(): void {
    this.paginaAtual = 0;
    this.carregarCategorias();
  }

  paginaAnterior(): void {
    if (this.paginaAtual > 0) {
      this.paginaAtual--;
      this.carregarCategorias();
    }
  }

  proximaPagina(): void {
    if (this.paginaAtual < this.totalPaginas - 1) {
      this.paginaAtual++;
      this.carregarCategorias();
    }
  }
}
