import { CommonModule } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonButtons, IonBackButton, IonToggle, IonLabel, IonItem } from '@ionic/angular/standalone';
import { Storage } from '@ionic/storage-angular';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.page.html',
  styleUrls: ['./settings.page.scss'],
  standalone: true,
  imports: [IonItem, IonLabel, IonToggle, IonBackButton, IonButtons, 
    IonHeader, IonToolbar, IonTitle, IonContent, IonButton, FormsModule, CommonModule
  ]
})
export class SettingsPage {

  constructor(@Inject(Storage) private storage: Storage) {}

  async clearAll() {
    await this.storage.clear();
  }
  darkMode = false;

async ngOnInit() {
  await this.storage.create();
  this.darkMode = (await this.storage.get('darkMode')) ?? false;
  document.body.classList.toggle('dark', this.darkMode);
}

async toggleDarkMode() {
  document.documentElement.classList.toggle('dark', this.darkMode);
  await this.storage.set('darkMode', this.darkMode);
}
}
