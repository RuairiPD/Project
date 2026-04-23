import { Component, OnInit, Inject } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonButton, IonBackButton, IonButtons, IonIcon } from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';
import { Storage } from '@ionic/storage-angular';
import { addIcons } from 'ionicons';
import { settingsOutline } from 'ionicons/icons';

@Component({
  selector: 'app-completed',
  templateUrl: './completed.page.html',
  styleUrls: ['./completed.page.scss'],
  standalone: true,
  imports: [IonIcon, IonButtons, IonBackButton, 
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonList, IonItem, IonButton,
    CommonModule
  ]
})
export class CompletedPage implements OnInit {

  completed: string[] = [];

  constructor(@Inject(Storage) private storage: Storage) {
    addIcons({ settingsOutline });
  }

  async ngOnInit() {
    await this.storage.create();
    this.completed = (await this.storage.get('completedItems')) ?? [];
  }

  async clearCompleted() {
    this.completed = [];
    await this.storage.set('completedItems', []);
  }
}
