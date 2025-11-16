import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, AlertController } from '@ionic/angular';
import { Router } from '@angular/router';
import { AuthService, User } from '../services/auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule]
})
export class RegisterPage {
  username = '';
  email = '';
  password = '';

  constructor(
    private authService: AuthService,
    private router: Router,
    private alertCtrl: AlertController
  ) {}

  async register() {
    if (!this.username || !this.email || !this.password) {
      const alert = await this.alertCtrl.create({
        header: 'Error',
        message: 'Completa todos los campos',
        buttons: ['OK']
      });
      await alert.present();
      return;
    }

    const newUser: User = {
      username: this.username,
      email: this.email,
      password: this.password
    };

    this.authService.register(newUser).subscribe({
      next: async () => {
        const alert = await this.alertCtrl.create({
          header: 'Éxito',
          message: 'Usuario registrado correctamente',
          buttons: ['OK']
        });
        await alert.present();

        // Redirige a login
        this.router.navigate(['/login']);
      },
      error: async (err) => {
        const alert = await this.alertCtrl.create({
          header: 'Error',
          message: err.error?.message || 'No se pudo registrar',
          buttons: ['OK']
        });
        await alert.present();
      }
    });
  }
}
