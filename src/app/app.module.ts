import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import Aura from '@primeuix/themes/aura';
import { BrowserModule } from '@angular/platform-browser';
import { CoreModule } from './core/core.module';
import { NgModule } from '@angular/core';
import { SharedModule } from './shared/shared.module';
import { ToastModule } from 'primeng/toast';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { providePrimeNG } from 'primeng/config';

@NgModule({
	declarations: [AppComponent],
	imports: [
		BrowserModule,
		AppRoutingModule,
		CoreModule,
		SharedModule,
		ToastModule
	],
	providers: [
		provideAnimationsAsync(),
		providePrimeNG({
			theme: {
				preset: Aura
			}
		})
	],
	bootstrap: [AppComponent]
})
export class AppModule {}
