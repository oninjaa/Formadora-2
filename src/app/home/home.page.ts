import { Component } from '@angular/core';
import { IonFooter,IonContent,IonBadge, IonTabBar, IonTabButton, IonIcon, IonLabel, IonCard, IonCardContent, IonCardHeader, IonCardTitle } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { homeSharp,personSharp , extensionPuzzleSharp } from 'ionicons/icons';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonFooter,IonContent,IonBadge, IonTabBar, IonTabButton, IonIcon, IonLabel, IonCard, IonCardContent, IonCardHeader, IonCardTitle, RouterLink],
})
export class HomePage {
  constructor() {
  addIcons({
      homeSharp ,
      personSharp,
      extensionPuzzleSharp
    });
  }
}
