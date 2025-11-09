import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-square',
  standalone: true,
  template: `
    <button class="square" (click)="onClick()" [disabled]="value !== null">
      {{ value }}
    </button>
  `,
  styles: [`
    .square {
      width: 100px;
      height: 100px;
      border: 2px solid #333;
      background: white;
      font-size: 2.5em;
      font-weight: bold;
      cursor: pointer;
      outline: none;
    }
    
    .square:hover {
      background: #f0f0f0;
    }
    
    .square:disabled {
      cursor: not-allowed;
    }
  `]
})
export class SquareComponent {
  @Input() value: 'X' | 'O' | null = null;
  @Output() squareClick = new EventEmitter<void>();

  onClick() {
    this.squareClick.emit();
  }
}