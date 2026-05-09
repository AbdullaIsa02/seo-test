import { Component, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  private title = inject(Title);
  private meta = inject(Meta);

  constructor() {

    this.title.setTitle('Angular SEO Test Website');

    this.meta.addTags([
      {
        name: 'description',
        content: 'Minimal Angular SSR SEO test deployed on Vercel'
      },
      {
        property: 'og:title',
        content: 'Angular SEO Test Website'
      },
      {
        property: 'og:description',
        content: 'Testing Angular SSR SEO'
      },
      {
        property: 'og:type',
        content: 'website'
      }
    ]);
  }
}