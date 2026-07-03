import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Usuario } from '../models/usuario.model';
import { Veiculo, VeiculosAPI } from '../models/veiculo.model';

@Injectable({
  providedIn: 'root'
})
export class FordService {
  private readonly API_URL = 'http://localhost:3001';

  constructor(private http: HttpClient) {}

  login(nome: string, senha: string): Observable<Usuario> {
    return this.http.post<Usuario>(`${this.API_URL}/login`, { nome, senha });
  }

  getVehicles(): Observable<Veiculo[]> {
    return this.http.get<VeiculosAPI>(`${this.API_URL}/vehicles`).pipe(
      map(res => res.vehicles)
    );
  }

  getVehicleTelemetry(vin: string): Observable<any> {
    return this.http.post<any>(`${this.API_URL}/vehicleData`, { vin });
  }
}
