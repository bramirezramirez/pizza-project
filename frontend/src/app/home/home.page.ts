import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, AlertController } from '@ionic/angular';
import { PizzaService, Pizza } from '../pizza.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule]
})
export class HomePage implements OnInit {
  pizzas: Pizza[] = [];
  newPizza: Pizza = { name: '', size: '', price: 0 };
  editingPizza: Pizza | null = null;

  constructor(
    private pizzaService: PizzaService,
    private alertCtrl: AlertController
  ) {}

  ngOnInit() {
    this.loadPizzas();
  }

  loadPizzas() {
    this.pizzaService.getPizzas().subscribe({
      next: (data) => (this.pizzas = data),
      error: (err) => console.error('Error cargando pizzas:', err)
    });
  }

  addPizza() {
    this.pizzaService.createPizza(this.newPizza).subscribe({
      next: () => {
        this.newPizza = { name: '', size: '', price: 0 };
        this.loadPizzas();
      },
      error: (err) => console.error('Error creando pizza:', err)
    });
  }

  async deletePizza(id?: number) {
    if (!id) return;

    const alert = await this.alertCtrl.create({
      header: 'Confirmar eliminación',
      message: '¿Seguro que quieres eliminar esta pizza?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Eliminar',
          handler: () => {
            this.pizzaService.deletePizza(id).subscribe({
              next: () => this.loadPizzas(),
              error: (err) => console.error('Error eliminando pizza:', err)
            });
          }
        }
      ]
    });
    await alert.present();
  }

  openEdit(pizza: Pizza) {
    this.editingPizza = { ...pizza };
  }

  closeEdit() {
    this.editingPizza = null;
  }

  async saveEdit() {
    if (!this.editingPizza?.id) return;

    const alert = await this.alertCtrl.create({
      header: 'Guardar cambios',
      message: '¿Deseas guardar los cambios realizados?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Guardar',
          handler: () => {
            this.pizzaService.updatePizza(this.editingPizza!.id!, this.editingPizza!).subscribe({
              next: () => {
                this.loadPizzas();
                this.closeEdit();
              },
              error: (err) => console.error('Error actualizando pizza:', err)
            });
          }
        }
      ]
    });
    await alert.present();
  }
}
