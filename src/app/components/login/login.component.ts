import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FordService } from '../../services/ford.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit {
  usuario = {
    nome: '',
    senha: ''
  };
  erro: string = '';

  constructor(private fordService: FordService, private router: Router) {}

  ngOnInit() {
    if (typeof window !== 'undefined' && window.localStorage) {
      const currentUser = window.localStorage.getItem('currentUser');
      if (currentUser) {
        this.router.navigate(['/home']);
      }
    }
  }

  login() {
    this.fordService.login(this.usuario.nome, this.usuario.senha).subscribe({
      next: (user) => {
        if (user) {
          if (typeof window !== 'undefined' && window.localStorage) {
            window.localStorage.setItem('currentUser', JSON.stringify(user));
          }
          this.router.navigate(['/home']);
        } else {
          this.erro = 'Usuário ou senha inválidos.';
        }
      },
      error: (err) => {
        this.erro = err.error?.message || 'Erro ao conectar com o servidor.';
        console.error(err);
      }
    });
  }
}
