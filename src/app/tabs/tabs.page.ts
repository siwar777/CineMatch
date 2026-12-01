
import { Component } from '@angular/core';
import {
  IonTabs,
  IonTabBar,
  IonTabButton,
  IonIcon,
  IonLabel,
  IonRouterOutlet,
} from '@ionic/angular';

import { addIcons } from 'ionicons';
import {
  homeOutline,
  compassOutline,
  heartOutline,
  peopleOutline,
  personOutline,
} from 'ionicons/icons';

addIcons({
  homeOutline,
  compassOutline,
  heartOutline,
  peopleOutline,
  personOutline,
});

@Component({
  selector: 'app-tabs',
  templateUrl: './tabs.page.html',
  styleUrls: ['./tabs.page.scss'],
  imports: [
    IonTabs,
    IonTabBar,
    IonTabButton,
    IonIcon,
    IonLabel,
    IonRouterOutlet,
  ],
})
export class TabsPage {}
