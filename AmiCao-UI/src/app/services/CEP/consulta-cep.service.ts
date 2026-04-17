import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, of } from 'rxjs';
import { EstadoBr } from './CEP-Models/estado-br.model';
import { Cidade } from './CEP-Models/cidade';
import { Idade } from './CEP-Models/idade';

@Injectable({
  providedIn: 'root'
})
export class ConsultaCepService {

  private baseUrl: string = 'https://localhost:5432/meuAmicao';
  constructor(private http: HttpClient) {}
  
  getIdades() {
    return this.http.get<Idade[]>('assets/dados/idades.json')
    .pipe(
      // tslint:disable-next-line:triple-equals
      map((idades: Idade[]) => idades.filter(i => i.id == 1))
    );
  }

  getEstadosBr() {
    return this.http.get<EstadoBr[]>('assets/dados/estadosbr.json');
  }

  setCidades(){
    return this.http.get<Cidade[]>('assets/dados/cidades.json')
    .pipe(
      map((cidades: Cidade[]) => cidades.filter(c => c.id == 5565))
    );
  }

  getCidades(estadoId: number) {
    console.log('Novo estado: ', estadoId)
    return this.http.get<Cidade[]>('assets/dados/cidades.json')
    .pipe(
      // tslint:disable-next-line:triple-equals
      map((cidades: Cidade[]) => cidades.filter(c => c.estado == estadoId))
    );
    }

    filtrarEstado(estado: any) {
      return this.http.get<any>(`${this.baseUrl}getPets/`)
      .pipe(
        map((pets: any[]) => pets.filter(p => p.estado == estado))
      );

    }

    consultaCEP(cep: string) {

      console.log("HEY!" + cep);
  
      // Nova variável "cep" somente com dígitos.
      cep = cep.replace(/\D/g, '');
  
      // Verifica se campo cep possui valor informado.
      if (cep !== '') {
        // Expressão regular para validar o CEP.
        const validacep = /^[0-9]{5}$/;
  
        // Valida o formato do CEP.
        if (validacep.test(cep)) {
          return this.http.get(`/api/${cep}`);
        }
              }
      return of({});
    }

}
