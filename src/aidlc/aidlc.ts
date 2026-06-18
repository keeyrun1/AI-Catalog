// Minimal AIDLC (AI Development Lifecycle) helpers and types
export type AIDLCStage = 'plan' | 'implement' | 'test' | 'deploy' | 'monitor';

export function aidlcStageName(stage: AIDLCStage): string {
  return `AIDLC stage: ${stage}`;
}
