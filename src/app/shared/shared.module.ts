import { CommonModule } from '@angular/common';
import { LoaderComponent } from './loader/loader.component';
import { NgModule } from '@angular/core';
import { UserCardComponent } from './user-card/user-card.component';

@NgModule({
  declarations: [LoaderComponent, UserCardComponent],
  imports: [CommonModule],
  exports: [LoaderComponent, UserCardComponent]
})
export class SharedModule { }
