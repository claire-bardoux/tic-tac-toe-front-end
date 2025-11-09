import { Component } from '@angular/core';
import { SquareComponent } from '../square/square.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-board',
  standalone: true,
  imports: [CommonModule, SquareComponent],
  template: `
    <div class="status">{{ status }}</div>
    <div class="board">
      @for (row of [0, 1, 2]; track row) {
        <div class="board-row">
          @for (col of [0, 1, 2]; track col) {
            <app-square
              [value]="squares[row * 3 + col]"
              (squareClick)="makeMove(row * 3 + col)">
            </app-square>
          }
        </div>
      }
    </div>
    <button class="reset-button" (click)="newGame()">Nouvelle partie</button>
  `,
  styles: [`
    .board {
      display: grid;
      gap: 0;
      width: 300px;
      margin: 20px auto;
    }

    .board-row {
      display: flex;
    }

    .status {
      margin: 20px 0;
      font-size: 1.5em;
      text-align: center;
    }

    .reset-button {
      display: block;
      margin: 20px auto;
      padding: 10px 20px;
      font-size: 1.2em;
      background: #4CAF50;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
    }

    .reset-button:hover {
      background: #45a049;
    }
  `]
})
export class BoardComponent {
  squares: ('X' | 'O' | null)[] = Array(9).fill(null);
  xIsNext = true;
  winner: string | null = null;

  get status(): string {
    if (this.winner) {
      return `Player ${this.winner} won !`;
    } else if (!this.squares.includes(null)) {
      return 'Tie !';
    } else {
      return `Next player : ${this.xIsNext ? 'X' : 'O'}`;
    }
  }

  makeMove(index: number): void {
    if (!this.squares[index] && !this.winner) {
      this.squares[index] = this.xIsNext ? 'X' : 'O';
      this.winner = this.calculateWinner();
      this.xIsNext = !this.xIsNext;
    }
  }

  newGame(): void {
    this.squares = Array(9).fill(null);
    this.winner = null;
    this.xIsNext = true;
  }

  private calculateWinner(): string | null {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // lines 
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
      [0, 4, 8], [2, 4, 6] // diagonal 
    ];

    for (const [a, b, c] of lines) {
      if (
        this.squares[a] &&
        this.squares[a] === this.squares[b] &&
        this.squares[a] === this.squares[c]
      ) {
        return this.squares[a];
      }
    }
    return null;
  }
}