import * as components from './components';

import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
;

@NgModule({
  declarations: [components.LoaderComponent, components.UserCardComponent],
  imports: [CommonModule],
  exports: [components.LoaderComponent, components.UserCardComponent]
})
export class SharedModule { }
