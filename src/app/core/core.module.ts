import { AppEffects, AppReducers } from './store';
import { FullRouterStateSerializer, StoreRouterConnectingModule } from '@ngrx/router-store';
import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';

import { EffectsModule } from '@ngrx/effects';
import { ErrorInterceptor } from './interceptors/error.interceptor';
import { NgModule } from '@angular/core';
import { StoreDevtoolsModule } from '@ngrx/store-devtools';
import { StoreModule } from '@ngrx/store';

@NgModule({ 
    imports: [
StoreModule.forRoot(AppReducers, {
			runtimeChecks: {	
				strictStateImmutability: false,
				strictActionImmutability: false
			}
		}),
        StoreDevtoolsModule.instrument({
			maxAge: 25, // Retains last 25 states
			logOnly: true
		}),
        StoreRouterConnectingModule.forRoot({
			serializer: FullRouterStateSerializer
		}),
		EffectsModule.forRoot(AppEffects)
    ], 
    providers: [
        { provide: HTTP_INTERCEPTORS, useClass: ErrorInterceptor, multi: true },
        provideHttpClient(withInterceptorsFromDi())
    ] })
export class CoreModule { }
