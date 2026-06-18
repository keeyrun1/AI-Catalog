import { Agent } from './agents';
import { SubAgent } from './subAgents';
import { Skill } from './skills';
import { aidlcStageName } from './aidlc';

async function main() {
  const agent = new Agent({ id: 'a1', name: 'MainAgent' });
  const sub = new SubAgent({ id: 's1', name: 'Helper' }, agent.config.id);
  const skill = new Skill({ id: 'sk1', name: 'Echo' });

  console.log(await agent.run('hello'));
  console.log(await sub.run('ping'));
  console.log(await skill.execute({ msg: 'hi' }));
  console.log(aidlcStageName('plan'));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
