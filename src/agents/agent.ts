export type AgentConfig = {
  id: string;
  name: string;
  description?: string;
};

export class Agent {
  config: AgentConfig;
  constructor(config: AgentConfig) {
    this.config = config;
  }

  async run(input: string): Promise<string> {
    return `Agent(${this.config.name}) received: ${input}`;
  }
}
