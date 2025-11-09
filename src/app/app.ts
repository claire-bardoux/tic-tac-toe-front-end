import { Component } from '@angular/core';
import { BoardComponent } from './components/board/board.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [BoardComponent],
  template: `
    <div class="app-container">
      <h1>Tic Tac Toe</h1>
      <app-board></app-board>
    </div>
  `,
  styles: [`
    .app-container {
      padding: 20px;
      text-align: center;
    }

    h1 {
      color: #333;
      margin-bottom: 30px;
    }
  `]
})
export class App {
  title = 'tic-tac-toe';
}
