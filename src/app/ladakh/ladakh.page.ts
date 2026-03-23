import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonContent } from '@ionic/angular/standalone';

@Component({
    selector: 'app-ladakh',
    templateUrl: './ladakh.page.html',
    styleUrls: ['./ladakh.page.scss'],
    standalone: true,
    imports: [CommonModule, IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonContent],
})
export class LadakhPage { }
