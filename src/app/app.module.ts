import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AgregarPalabraComponent } from './components/agregar-palabra/agregar-palabra.component';
import { ListaPalabrasComponent } from './components/lista-palabras/lista-palabras.component';

@NgModule({
  declarations: [
    AppComponent,
    AgregarPalabraComponent,
    ListaPalabrasComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
