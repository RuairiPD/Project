import { Component, OnInit } from '@angular/core';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonInput,
  IonList, IonItem, IonIcon, IonBackButton, IonButtons } from '@ionic/angular/standalone';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { addIcons } from 'ionicons';
import { trash, checkmarkDone, settingsOutline } from 'ionicons/icons';
import { Storage } from '@ionic/storage-angular';
import {trigger, transition, style, animate} from '@angular/animations';
import { HapticsService } from '../services/haptics.service';



@Component({
  selector: 'app-shopping-list',
  templateUrl: './shopping-list.page.html',
  styleUrls: ['./shopping-list.page.scss'],
  standalone: true,
  imports: [IonButtons, IonBackButton, 
    IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonInput,
    IonList, IonItem, IonIcon,
    FormsModule,
    CommonModule
  ],
  animations: [
  trigger('itemAnim', [
    transition(':enter', [
      style({ opacity: 0, transform: 'scale(0.8)' }),
      animate(
        '350ms cubic-bezier(0.34, 1.56, 0.64, 1)',
        style({ opacity: 1, transform: 'scale(1)' })
      )
    ]),
    transition(':leave', [
      style({ opacity: 1, transform: 'scale(1)' }),
      animate(
        '350ms ease-in',
        style({ opacity: 0, transform: 'scale(0.6)' })
      )
    ])
  ])
]



})
export class ShoppingListPage implements OnInit {

  newItem = '';
  shoppingList: string[] = [];

 constructor(
  private storage: Storage,
  private haptics: HapticsService
) {
  addIcons({ trash, checkmarkDone, settingsOutline });
}


  async ngOnInit() {
    await this.storage.create();
    this.shoppingList = (await this.storage.get('shoppingList')) ?? [];
  }

  async addItem() {
    console.log('ADD CLICKED', this.newItem);

    if (!this.newItem.trim()) return;

    await this.haptics.impact();

    this.shoppingList = [...this.shoppingList, this.newItem.trim()];
    this.newItem = '';

    await this.storage.set('shoppingList', this.shoppingList);
  }

  async removeItem(index: number) {
    this.shoppingList.splice(index, 1);
    this.shoppingList = [...this.shoppingList];
    await this.storage.set('shoppingList', this.shoppingList);
  }

  async completeItem(index: number) {
    const item = this.shoppingList[index];

    
    this.shoppingList.splice(index, 1);
    this.shoppingList = [...this.shoppingList];
    await this.storage.set('shoppingList', this.shoppingList);

    const completed = (await this.storage.get('completedItems')) ?? [];
    completed.push(item);
    await this.storage.set('completedItems', completed);
  }
}
