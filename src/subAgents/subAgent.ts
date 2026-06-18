import { Agent, AgentConfig } from '../agents/agent';

export class SubAgent extends Agent {
  parentId?: string;
  constructor(config: AgentConfig, parentId?: string) {
    super(config);
    this.parentId = parentId;
  }

  async run(input: string): Promise<string> {
    const parent = this.parentId ? ` (parent=${this.parentId})` : '';
    return `SubAgent(${this.config.name})${parent} received: ${input}`;
  }
}
