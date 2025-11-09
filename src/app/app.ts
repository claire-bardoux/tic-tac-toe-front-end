import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <main>
      <h1>Hello World</h1>
    </main>
  `,
  styles: [`
    main {
      padding: 1rem;
      max-width: 800px;
      margin: 0 auto;
    }
  `]
})
export class App {}
