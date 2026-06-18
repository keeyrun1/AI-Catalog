"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.useAgent = useAgent;
function useAgent(agent) {
    return {
        run: (input) => agent.run(input),
    };
}
