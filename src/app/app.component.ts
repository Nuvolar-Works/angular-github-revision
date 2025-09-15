import { Component } from '@angular/core';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.scss'],
    standalone: false
})
export class AppComponent {
  title: string = 'angular-github-revision';
  currentTheme: 'light' | 'dark' = 'light';

  constructor() {
    document.body.classList.add('light-theme');
  }
  // Toggle between light and dark themes
  public toggleTheme() {
    this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
    document.body.classList.toggle('dark-theme', this.currentTheme === 'dark');
    document.body.classList.toggle('light-theme', this.currentTheme === 'light');
  }
}
