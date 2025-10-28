import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-agregar-palabra',
  templateUrl: './agregar-palabra.component.html',
  styleUrls: ['./agregar-palabra.component.scss']
})
export class AgregarPalabraComponent {

  nuevaPalabra: string = '';
  @Output() palabraAgregada = new EventEmitter<string>();

  agregarPalabra(){
    if(this.nuevaPalabra.trim() !== ''){
      this.palabraAgregada.emit(this.nuevaPalabra.trim());
      this.nuevaPalabra = '';
    }
  }
}
