import { Injectable, inject } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';

import { environment } from '../../../environment/environment';

import { AgendamentoRequest } from '../models/agendamento-request';

import { AgendamentoResponse } from '../models/agendamento-response';

import { PageResponse } from '../models/page-response';

@Injectable({
  providedIn: 'root',
})
export class AgendamentoService {
  private readonly http = inject(HttpClient);

  private readonly API = `${environment.apiUrl}/agendamentos`;

  listar(page = 0, size = 20, termo?: string): Observable<PageResponse<AgendamentoResponse>> {
    const params: Record<string, string> = {
      page: String(page),
      size: String(size),
    };

    if (termo?.trim()) {
      params['termo'] = termo;
    }

    return this.http.get<PageResponse<AgendamentoResponse>>(this.API, {
      params,
    });
  }

  obterPorId(id: number): Observable<AgendamentoResponse> {
    return this.http.get<AgendamentoResponse>(`${this.API}/${id}`);
  }

  cadastrar(request: AgendamentoRequest): Observable<AgendamentoResponse> {
    return this.http.post<AgendamentoResponse>(this.API, request);
  }

  atualizar(id: number, request: AgendamentoRequest): Observable<AgendamentoResponse> {
    return this.http.put<AgendamentoResponse>(`${this.API}/${id}`, request);
  }

  cancelar(id: number): Observable<void> {
    return this.http.put<void>(`${this.API}/${id}/cancelar`, {});
  }

  finalizar(id: number): Observable<void> {
    return this.http.put<void>(`${this.API}/${id}/finalizar`, {});
  }
}
