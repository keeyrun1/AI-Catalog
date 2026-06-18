"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const agents_1 = require("./agents");
const subAgents_1 = require("./subAgents");
const skills_1 = require("./skills");
const aidlc_1 = require("./aidlc");
async function main() {
    const agent = new agents_1.Agent({ id: 'a1', name: 'MainAgent' });
    const sub = new subAgents_1.SubAgent({ id: 's1', name: 'Helper' }, agent.config.id);
    const skill = new skills_1.Skill({ id: 'sk1', name: 'Echo' });
    console.log(await agent.run('hello'));
    console.log(await sub.run('ping'));
    console.log(await skill.execute({ msg: 'hi' }));
    console.log((0, aidlc_1.aidlcStageName)('plan'));
}
main().catch((err) => {
    console.error(err);
    process.exit(1);
});
