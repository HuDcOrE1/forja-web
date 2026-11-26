import { Component, OnInit, inject } from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

import { RouterLink } from '@angular/router';

import { UsuarioService } from '../../core/services/usuario.service';

import { UsuarioResponse } from '../../core/models/usuario-response';

import { PageResponse } from '../../core/models/page-response';

import { UsuarioListComponent } from './components/usuario-list/usuario-list';

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, UsuarioListComponent],
  templateUrl: './usuarios.html',
  styleUrl: './usuarios.scss',
})
export class UsuariosComponent implements OnInit {
  private readonly usuarioService = inject(UsuarioService);

  usuarios: UsuarioResponse[] = [];

  paginaAtual = 0;

  itensPorPagina = 20;

  totalPaginas = 0;

  totalElementos = 0;

  ngOnInit(): void {
    this.carregarUsuarios();
  }

  carregarUsuarios(): void {
    this.usuarioService
      .listar(this.paginaAtual, this.itensPorPagina)
      .subscribe((response: PageResponse<UsuarioResponse>) => {
        this.usuarios = response.content;
        this.totalPaginas = response.totalPages;
        this.totalElementos = response.totalElements;
      });
  }

  paginaAnterior(): void {
    if (this.paginaAtual > 0) {
      this.paginaAtual--;
      this.carregarUsuarios();
    }
  }

  proximaPagina(): void {
    if (this.paginaAtual < this.totalPaginas - 1) {
      this.paginaAtual++;
      this.carregarUsuarios();
    }
  }
}
