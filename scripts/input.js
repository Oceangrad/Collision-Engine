class Input {
    #aliases;
    #lambda;

    constructor(aliases, lambda) {
        this.#aliases = aliases;
        this.#lambda = lambda;
    }

    onInput() {
        return this.#lambda.apply();
    }

    get aliases() {
        return this.#aliases;
    }
}