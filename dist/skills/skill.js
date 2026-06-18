"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Skill = void 0;
class Skill {
    constructor(meta) {
        this.meta = meta;
    }
    async execute(payload) {
        return { ok: true, payload };
    }
}
exports.Skill = Skill;
