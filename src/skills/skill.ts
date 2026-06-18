export type SkillMeta = {
  id: string;
  name: string;
  description?: string;
};

export class Skill {
  meta: SkillMeta;
  constructor(meta: SkillMeta) {
    this.meta = meta;
  }

  async execute(payload: any): Promise<any> {
    return { ok: true, payload };
  }
}
