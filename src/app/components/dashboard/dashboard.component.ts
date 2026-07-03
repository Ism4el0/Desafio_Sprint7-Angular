// Componente de controle da tela Dashboard da Ford
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { FordService } from '../../services/ford.service';
import { Veiculo } from '../../models/veiculo.model';
import { Subject, debounceTime, distinctUntilChanged, filter, map, pluck, forkJoin } from 'rxjs';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  veiculos: Veiculo[] = [];
  selectedVehicle: Veiculo | null = null;
  
  vehicleData: any[] = [];
  filteredVehicleData: any[] = [];
  
  isSidebarOpen = false;
  isUserDropdownOpen = false;
  isChangePasswordModalOpen = false;

  isSearching = false;

  userName = 'Usuário';
  userEmail = '';

  changePasswordForm = {
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  };
  changePasswordError = '';
  changePasswordSuccess = '';

  private searchSubject = new Subject<{ term: string }>();

  constructor(private fordService: FordService, private router: Router) {}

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

    this.loadVehicles();
    this.loadVehicleData();

    // RxJS logic for table search (Passo 11 & Critérios de Avaliação)
    this.searchSubject.pipe(
      debounceTime(300),
      map(x => x.term.trim()),
      distinctUntilChanged()
    ).subscribe(term => {
      this.isSearching = term !== '';
      if (this.isSearching) {
        const termLower = term.toLowerCase();
        this.filteredVehicleData = this.vehicleData.filter(v => 
          v.vin.toLowerCase().includes(termLower) || 
          v.odometro.toString().includes(termLower)
        );
      } else {
        this.filteredVehicleData = [];
      }
    });
  }

  loadVehicles() {
    this.fordService.getVehicles().subscribe(data => {
      this.veiculos = data;
      if (this.veiculos.length > 0) {
        this.onVehicleSelect(this.veiculos[0].vehicle);
      }
    });
  }

  loadVehicleData() {
    const vins = [
      '2FRHDUYS2Y63NHD22454',
      '2RFAASDY54E4HDU34874',
      '2FRHDUYS2Y63NHD22455',
      '2RFAASDY54E4HDU34875',
      '2FRHDUYS2Y63NHD22654',
      '2FRHDUYS2Y63NHD22854'
    ];
    const requests = vins.map(vin => 
      this.fordService.getVehicleTelemetry(vin).pipe(
        map(data => ({ vin, ...data }))
      )
    );
    forkJoin(requests).subscribe({
      next: (data) => {
        this.vehicleData = data;
        this.filteredVehicleData = []; // Inicia vazio por padrão
      },
      error: (err) => {
        console.error('Erro ao carregar telemetria:', err);
      }
    });
  }

  onVehicleSelect(vehicleName: string) {
    this.selectedVehicle = this.veiculos.find(v => v.vehicle === vehicleName) || null;
  }

  onSearchChange(event: any) {
    this.searchSubject.next({ term: event.target.value });
  }

  getVehicleImage(name: string | undefined): string {
    if (!name) return '/assets/ford.png';
    
    const nameLower = name.toLowerCase();
    if (nameLower.includes('mustang')) return '/assets/mustang.png';
    if (nameLower.includes('ranger')) return '/assets/ranger.png';
    if (nameLower.includes('territory')) return '/assets/territory.png';
    if (nameLower.includes('bronco')) return '/assets/broncoSport.png';
    
    return '/assets/ford.png';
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
