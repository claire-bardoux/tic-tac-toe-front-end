# Tic Tac Toe Frontend

A modern Tic Tac Toe game built with Angular, featuring a clean and responsive design.

## Basic features to implement 

- [ ] Interactive 3x3 game board
- [ ] Turn-based gameplay (X and O players)
- [ ] Win detection
- [ ] Game state management
- [ ] Responsive design for all devices
- [ ] Score tracking

## Technologies Used

- Angular 20.3.0
- TypeScript
- HTML5
- CSS3

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── board/        # Game board component
│   │   ├── square/       # Individual square component
│   │   └── game/         # Main game component
│   ├── models/          # Game interfaces and types
│   ├── services/        # Game logic and state management
│   └── app.ts           # Root component
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm (comes with Node.js)
- Angular CLI

### Installation

1. Clone the repository
   ```bash
   git clone <repository-url>
   ```

2. Navigate to the project directory
   ```bash
   cd tic-tac-toe-front-end
   ```

3. Install dependencies
   ```bash
   npm install
   ```

4. Start the development server
   ```bash
   ng serve
   ```

5. Open your browser and navigate to `http://localhost:4200`

## Development Guidelines

### Components

- **Board Component**: Manages the game board layout and state
- **Square Component**: Represents individual squares in the game board
- **Game Component**: Handles game logic and player turns

### Game Rules

1. Players take turns placing their marks (X or O)
2. First player to get 3 in a row (horizontal, vertical, or diagonal) wins
3. If all squares are filled and no winner, game is a draw

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Future Enhancements

- [ ] Add multiplayer support
- [ ] Implement AI opponent
- [ ] Add game history
- [ ] Add animations
- [ ] Add sound effects
- [ ] Add player customization

## License

This project is licensed under the MIT License - see the LICENSE file for details

## Acknowledgments

- Angular Documentation
- Modern TypeScript practices
- Clean code principles
