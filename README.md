I redid this project from scratch because in my previous attempt at making a chess program, I was getting annoyed of having to debug for hours due to immutable state in React, which is why I restarted this project with state management to consider. 

The main changes I have made is that I am now storing two different chessboards in my program, one for the actual program to use, and the other for React to render the board on the app, which makes it easier to manage as I can just choose to re-render my page if the actual board changes.

Other than that, the strength of the bot remained the same, which is just moving random pieces until it can't move anymore.

27/3/2026