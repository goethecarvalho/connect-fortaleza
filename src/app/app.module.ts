import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { AppComponent } from './component/app.component';
import { CommonModule } from '@angular/common';

@NgModule({
  declarations: [
    // your components here
  ],
  imports: [
    CommonModule,
    FormsModule,
    BrowserModule,
    AppComponent
  ],
  providers: [],
  bootstrap: []
})
export class AppModule { }