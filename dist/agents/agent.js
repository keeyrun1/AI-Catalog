"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Agent = void 0;
class Agent {
    constructor(config) {
        this.config = config;
    }
    async run(input) {
        return `Agent(${this.config.name}) received: ${input}`;
    }
}
exports.Agent = Agent;
