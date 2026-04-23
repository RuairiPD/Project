import { Component, OnInit, Inject } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonLabel, IonList, IonItem, IonButtons, IonIcon } from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';
import { Storage } from '@ionic/storage-angular';
import { CommonModule } from '@angular/common';
import { addIcons } from 'ionicons';
import { settingsOutline } from 'ionicons/icons';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonIcon, IonButtons, 
    IonLabel, IonButton, IonHeader, IonToolbar, IonTitle, IonContent,
    IonList, IonItem, RouterLink, CommonModule
  ],
})
export class HomePage implements OnInit {

  shoppingList: string[] = [];

  constructor(@Inject(Storage) private storage: Storage) {
    addIcons({ settingsOutline });
  }

  async ngOnInit() {
    await this.storage.create();
  }

  async ionViewWillEnter() {
    this.shoppingList = (await this.storage.get('shoppingList')) ?? [];
  }
}
