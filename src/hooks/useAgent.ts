import { Agent } from '../agents/agent';

export function useAgent(agent: Agent) {
  return {
    run: (input: string) => agent.run(input),
  };
}
