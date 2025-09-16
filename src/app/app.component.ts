import { Component } from '@angular/core';
import { ThemeMode } from '@shared/constants';

@Component({
	selector: 'app-root',
	templateUrl: './app.component.html',
	styleUrls: ['./app.component.scss'],
	standalone: false
})
export class AppComponent {
	currentTheme: ThemeMode = ThemeMode.LIGHT;

	constructor() {
		document.body.classList.add(this.currentTheme);
	}

	// Toggle between light and dark themes
	public toggleTheme() {
		this.currentTheme =
			this.currentTheme === ThemeMode.LIGHT
				? ThemeMode.DARK
				: ThemeMode.LIGHT;
		document.body.classList.toggle(
			ThemeMode.DARK,
			this.currentTheme === ThemeMode.DARK
		);
		document.body.classList.toggle(
			ThemeMode.LIGHT,
			this.currentTheme === ThemeMode.LIGHT
		);
	}
}
