import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-lista-palabras',
  templateUrl: './lista-palabras.component.html',
  styleUrls: ['./lista-palabras.component.scss']
})
export class ListaPalabrasComponent {
  @Input() palabras: string[] = [];

  @Output() eliminar = new EventEmitter<number>();
  @Output() editar = new EventEmitter<{ index: number; palabra: string }>();

  editingIndex: number | null = null;
  editText: string = '';

  startEdit(i: number, palabra: string) {
    this.editingIndex = i;
    this.editText = palabra;
  }

  cancelEdit() {
    this.editingIndex = null;
    this.editText = '';
  }

  saveEdit(i: number) {
    const nueva = this.editText.trim();
    if (nueva) {
      this.editar.emit({ index: i, palabra: nueva });
      this.cancelEdit();
    }
  }

  delete(i: number) {
    this.eliminar.emit(i);
  }
}
