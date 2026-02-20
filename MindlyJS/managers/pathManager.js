import { EasyStar } from '../libs/easystar-0.4.3.js';

export class PathManager {
    constructor(gm) {
        this.gm = gm;
        this.easystar = new EasyStar.js();
        this.worldWidth = 0;
        this.worldHeight = 0;
        this.tileSize = 80;
        this.standXPosition = 0;
    }

    start() {
        this.grid = this.gm.dataManager.map.grid;
        this.worldHeight = this.grid.length * this.tileSize;
        this.worldWidth = this.grid[0].length * this.tileSize;
        this.easystar.setGrid(this.grid);
        this.easystar.setAcceptableTiles([0]);
        this.easystar.enableDiagonals();
        this.easystar.enableCornerCutting();
    }

    findPath(startPosition, endPosition, callback) {
        this.easystar.findPath(startPosition.x, startPosition.y, endPosition.x, endPosition.y, (path) => {
            if (path === null) {
                console.error("Path was not found.");
            } else {
                callback(path);
            }
        });
        this.easystar.calculate();
    }
}