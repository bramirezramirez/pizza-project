import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, AlertController } from '@ionic/angular';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule, RouterModule] // Módulos necesarios
})
export class LoginPage {
  email = '';
  password = '';

  constructor(
    private authService: AuthService,  // Login
    private router: Router,            // Para navegar entre páginas
    private alertCtrl: AlertController // Mostrar alertas
  ) {}

  ionViewWillEnter() {  // Esto lo he puesto ya que cada vez que hacia el logout se quedaban los datos anteriores
    this.email = '';
    this.password = '';
  }

  async login() { //login
    if (!this.email || !this.password) {
      const alert = await this.alertCtrl.create({
        header: 'Error',
        message: 'Debes completar todos los campos',
        buttons: ['OK']
      });
      await alert.present();
      return;
    }

    this.authService.login(this.email, this.password).subscribe({
      next: async (res) => {
        // Guardamos el token si tu backend devuelve uno
        localStorage.setItem('token', res.token); 

        // Navegamos a la página de inicio
        await this.router.navigate(['/home']);
      },
      error: async (err) => {
        const alert = await this.alertCtrl.create({
          header: 'Login fallido',
          message: 'Email o contraseña incorrectos',
          buttons: ['OK']
        });
        await alert.present();
      }
    });
  }
}
