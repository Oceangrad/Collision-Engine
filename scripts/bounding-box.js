class BoundingBox {
    #elem;
    
    constructor(element) {
        this.#elem = element;
    }

    get element() {
        return this.#elem;
    }

    set element(val) {
        throw new Error(`Unable to set value ${val} to object ${this.#elem}!`);
    }

    get pos() {
        let coords = this.#elem.style.translate.split(' ');
        return new Vector(parseFloat(coords[0].replace('em', '')), parseFloat(coords[1].replace('em', '')));
    }

    set pos(vector) {
        this.#elem.style.translate = `${vector.x}em ${vector.y}em`;
    }

    get size() {
        return new Vector(parseFloat(this.#elem.style.width.replace('em', '')), parseFloat(this.#elem.style.height.replace('em', '')));
    }

    set size(vector) {
        this.#elem.style.width = `${vector.x}em`;
        this.#elem.style.height = `${vector.y}em`;
    }

    get leftFace() {
        return this.pos.x;
    }

    get rightFace() {
        return this.pos.x + this.size.x;
    }

    get topFace() {
        return this.pos.y;
    }

    get bottomFace() {
        return this.pos.y + this.size.y;
    }

    collidesWith(collider) {
        return ((this.leftFace >= collider.leftFace && this.leftFace <= collider.rightFace) || (this.rightFace >= collider.leftFace && this.rightFace <= collider.rightFace)) && // COLLISION ON X-AXIS
                ((this.topFace >= collider.topFace && this.topFace <= collider.bottomFace) || (this.bottomFace >= collider.topFace && this.bottomFace <= collider.bottomFace)); // COLLISION ON Y-AXIS
    }
}