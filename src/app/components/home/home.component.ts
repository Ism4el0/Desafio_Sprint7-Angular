// Componente de controle da tela Home da Ford
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
  isSidebarOpen = false;
  isUserDropdownOpen = false;
  isChangePasswordModalOpen = false;


  userName = 'Usuário';
  userEmail = '';

  changePasswordForm = {
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  };
  changePasswordError = '';
  changePasswordSuccess = '';

  constructor(private router: Router) {}

  ngOnInit() {
    if (typeof window !== 'undefined' && window.localStorage) {


      const currentUser = window.localStorage.getItem('currentUser');
      if (!currentUser) {
        this.router.navigate(['/login']);
        return;
      }
      const user = JSON.parse(currentUser);
      this.userName = user.nome || 'Usuário';
      this.userEmail = user.email || '';
    }
  }





  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  toggleUserDropdown() {
    this.isUserDropdownOpen = !this.isUserDropdownOpen;
  }

  openChangePasswordModal() {
    this.isChangePasswordModalOpen = true;
    this.isUserDropdownOpen = false;
    this.changePasswordError = '';
    this.changePasswordSuccess = '';
    this.changePasswordForm = {
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    };
  }

  closeChangePasswordModal() {
    this.isChangePasswordModalOpen = false;
  }

  submitChangePassword() {
    this.changePasswordError = '';
    this.changePasswordSuccess = '';

    if (!this.changePasswordForm.currentPassword || !this.changePasswordForm.newPassword || !this.changePasswordForm.confirmPassword) {
      this.changePasswordError = 'Preencha todos os campos.';
      return;
    }

    if (this.changePasswordForm.newPassword !== this.changePasswordForm.confirmPassword) {
      this.changePasswordError = 'A nova senha e a confirmação não coincidem.';
      return;
    }

    this.changePasswordSuccess = 'Senha alterada com sucesso!';
    setTimeout(() => {
      this.closeChangePasswordModal();
    }, 1500);
  }

  logout() {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.removeItem('currentUser');
    }
    this.router.navigate(['/login']);
  }
}
