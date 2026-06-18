"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SubAgent = void 0;
const agent_1 = require("../agents/agent");
class SubAgent extends agent_1.Agent {
    constructor(config, parentId) {
        super(config);
        this.parentId = parentId;
    }
    async run(input) {
        const parent = this.parentId ? ` (parent=${this.parentId})` : '';
        return `SubAgent(${this.config.name})${parent} received: ${input}`;
    }
}
exports.SubAgent = SubAgent;
