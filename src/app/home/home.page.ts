import { Component, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonButton, IonIcon } from '@ionic/angular/standalone';
import Swiper from 'swiper';
import { Autoplay, Navigation } from 'swiper/modules';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [CommonModule, RouterLink, IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonButton, IonIcon],
})
export class HomePage implements AfterViewInit {
  @ViewChild('swiperContainer') swiperContainer!: ElementRef;

  bannerSlides = [
    { image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80', title: 'Beautiful Beach', subtitle: 'Discover the most beautiful beaches' },
    { image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80', title: 'Mountain Adventure', subtitle: 'Explore majestic mountains' },
    { image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80', title: 'City Exploration', subtitle: 'Visit amazing cities around the world' },
    { image: 'https://images.unsplash.com/photo-1530789253388-582c481c54b0?w=800&q=80', title: 'Tropical Paradise', subtitle: 'Experience tropical getaways' }
  ];

  ngAfterViewInit(): void {
    new Swiper(this.swiperContainer.nativeElement, {
      modules: [Autoplay, Navigation],
      slidesPerView: 1,
      loop: true,
      autoplay: { delay: 3000, disableOnInteraction: false },
      navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
    });
  }
}
