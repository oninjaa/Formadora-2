import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonBadge, IonTabBar, IonTabButton, IonIcon, IonLabel, IonFooter, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonAvatar, IonText, IonList, IonItem } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { person, people, location, time, homeSharp, personSharp, extensionPuzzleSharp, bookSharp } from 'ionicons/icons';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  templateUrl: './about.page.html',
  styleUrls: ['./about.page.scss'],
  standalone: true,
  imports: [IonContent, IonBadge, IonTabBar, IonTabButton, IonIcon, IonLabel, IonFooter, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonAvatar, IonText, IonList, IonItem, CommonModule, FormsModule, RouterLink]
})
export class AboutPage  {

  constructor() {
    addIcons({person,bookSharp,location,time,homeSharp,personSharp,extensionPuzzleSharp,people,});
  }


}
