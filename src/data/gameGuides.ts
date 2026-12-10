/**
 * Server-rendered "how to play" copy for the game pages. Every statement is taken from the
 * game component it describes (board sizes, controls, scoring and what is saved), so it
 * can be checked against FloodGame.tsx, MergeGame.tsx, MinesweeperGame.tsx and ZipGame.tsx.
 */
export interface GameGuide {
    slug: "flood" | "merge" | "mines" | "zip";
    heading: string;
    whatItIs: string;
    howToPlay: string;
    controls: string;
    scoring: string;
    tips: string;
}

export const GAME_GUIDES: GameGuide[] = [
    {
        slug: "flood",
        heading: "How to play Flood Fill",
        whatItIs:
            "Flood Fill is a colour-flooding puzzle built on graph traversal. Your territory is the group of connected tiles that shares a colour with the top-left tile, and every move grows that group. The aim is to turn the whole board one colour before your moves run out.",
        howToPlay:
            "You start in the top-left tile of a 12×12 board, which has 144 cells. Pick one of six colours and your connected territory turns that colour, absorbing every adjacent tile that already matches it. Unify the whole board within 25 moves.",
        controls: "Click or tap one of the six colour buttons to flood your territory with that colour.",
        scoring:
            "There are no points. The counter shows how many of your 25 moves are left and a timer runs while you play. When you win, your lowest move count is saved as your best, in this browser only.",
        tips:
            "Plan a few moves ahead instead of always picking the colour next to you. Favour colours that open up the most neighbouring tiles, clear small isolated patches before they get cut off, and head for the far corner early so your territory grows in more than one direction.",
    },
    {
        slug: "merge",
        heading: "How to play Merge 2048",
        whatItIs:
            "Merge 2048 is a sliding-tile puzzle played on a 4×4 grid. Every number is a power of two, and the game is about planning merges so the board never fills up. It is a good example of combinatorial state, because each move changes the whole grid at once.",
        howToPlay:
            "The board is a 4×4 grid. Slide every tile in one direction, and two tiles with the same number that collide merge into one tile of double the value, so 2 + 2 makes 4. After every move a new 2 or 4 appears in a random open slot. Make a 2048 tile to win, or keep going for a higher score.",
        controls: "Use the arrow keys or WASD, or swipe on a touch screen.",
        scoring:
            "Each merge adds the value of the new tile to your score, so merging two 8s adds 16. Your best score is saved in this browser only.",
        tips:
            "Keep your largest tile in a corner and build a descending chain of tiles along one edge. Stick to two or three directions and use the fourth only when you have to. Merge small tiles early so they do not block the board.",
    },
    {
        slug: "mines",
        heading: "How to play Minesweeper",
        whatItIs:
            "Minesweeper is a deduction puzzle on a 9×9 board. Once the numbers appear nothing is left to chance: each number is a clue about the tiles around it, and the skill is combining clues to find tiles that must be safe or must hold a mine.",
        howToPlay:
            "A 9×9 board hides 10 mines. Uncover a tile to see how many mines touch it, including diagonally, and use those numbers to work out where the mines are. Clear every safe tile without uncovering a mine. Your first uncovered tile is always safe.",
        controls:
            "Left-click or tap to uncover a tile. Right-click, or switch on Flag Mode on a touch screen, to flag a suspected mine.",
        scoring:
            "There are no points. A timer runs while you play, and your fastest clear is saved as your best time, in this browser only.",
        tips:
            "Start by opening up the area around your first safe tile, then look for numbers whose neighbours are already accounted for. A 1 with only one hidden neighbour means that neighbour is a mine, so flag it and the surrounding numbers get easier. Only guess when no certain move is left.",
    },
    {
        slug: "zip",
        heading: "How to play Zip Puzzle",
        whatItIs:
            "Zip Puzzle is a path-drawing puzzle on a small grid, related to the classic Hamiltonian path problem. Numbered cells are waypoints you must visit in order, and the extra rule that the path must fill every cell is what makes it tricky. The Daily Challenge uses the same board for everyone on a given day.",
        howToPlay:
            "Connect the numbered cells in order, from 1 up to the highest number, with one continuous path that fills every cell on the grid exactly once. The path moves up, down, left or right and cannot cross itself. There are three boards: a 4×4 Novice level, a 5×5 Standard level and a 5×5 Daily Challenge.",
        controls:
            "Click or tap a cell next to the end of your path to extend it. Click an earlier cell on the path to cut it back to that point, or use the Undo and Reset buttons.",
        scoring:
            "A timer runs while you play, and your best time for each level is saved in this browser only.",
        tips:
            "Start with the corners and edges, which have the fewest ways through. Work backwards from the highest number as well as forwards from 1, and if you hit a dead end, cut the path back to the last choice point instead of resetting the whole board.",
    },
];
