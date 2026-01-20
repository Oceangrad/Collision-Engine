class Vector {
    static up = new Vector(0, -1);
    static left = new Vector(-1, 0);
    static down = new Vector(0, 1);
    static right = new Vector(1, 0);
    
    #x;
    #y;

    constructor(x, y) {
        this.#x = x;
        this.#y = y;
    }

    get x() {
        return this.#x;
    }

    get y() {
        return this.#y;
    }
}