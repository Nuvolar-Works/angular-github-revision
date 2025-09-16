import * as components from './components';

import { CommonModule } from '@angular/common';
import { MessageService } from 'primeng/api';
import { NgModule } from '@angular/core';

@NgModule({
	declarations: [components.LoaderComponent, components.UserCardComponent],
	imports: [CommonModule],
	providers: [MessageService],
	exports: [components.LoaderComponent, components.UserCardComponent]
})
export class SharedModule {}
