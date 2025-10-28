import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  listaPalabra: string[] = [];
  agregarPalabraALista(palabra: string){
    this.listaPalabra.push(palabra);
  }

  eliminarPalabra(index: number) {
    if (index >= 0 && index < this.listaPalabra.length) {
      this.listaPalabra.splice(index, 1);
    }
  }

  editarPalabra(payload: { index: number; palabra: string }) {
    const { index, palabra } = payload;
    if (index >= 0 && index < this.listaPalabra.length) {
      this.listaPalabra[index] = palabra;
    }
  }
}
