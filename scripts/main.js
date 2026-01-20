const COLLIDERS = Array.from(document.querySelectorAll("c-box")).map(elem => new BoundingBox(elem));
const PLAYER = new BoundingBox(document.querySelector("player"));

const INPUTS = {
    forward:    new Input(["w", "ц"], () => { PLAYER.move(Vector.up); }),
    left:       new Input(["a", "ф"], () => { PLAYER.move(Vector.left); }),
    back:       new Input(["s", "ы"], () => { PLAYER.move(Vector.down); }),
    right:      new Input(["d", "в"], () => { PLAYER.move(Vector.right); }),
    interact:   new Input(["e", "у"], () => { console.log("Interracting :3"); })
}

let prevInput = undefined;

PLAYER.move = function(vec) {

    let prevPlayerPos = PLAYER.pos;
    PLAYER.pos = new Vector(PLAYER.pos.x + vec.x, PLAYER.pos.y + vec.y);

    COLLIDERS.forEach(collider => {
        if (PLAYER.collidesWith(collider)) {
            PLAYER.pos = prevPlayerPos;
        }
    });
}

function keyDown(event) {
    if (prevInput !== undefined && prevInput.aliases.includes(event.key.toLowerCase())) {
        prevInput.onInput();
        return;
    }

    Object.values(INPUTS).forEach(input => {        
        if (input.aliases.includes(event.key.toLowerCase())) {
            input.onInput();
            prevInput = input;
            return;
        }
    });
}