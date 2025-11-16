import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-protected',
  templateUrl: './protected.page.html',
  styleUrls: ['./protected.page.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule]
})
export class ProtectedPage {
  user = { name: 'Usuario de prueba' };
}
