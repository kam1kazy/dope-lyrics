import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

import { expect, test } from 'bun:test';

import { buildScratchSystem, SCRATCH_MODES } from '~/modules/ai/scratch/frame';

const archived = {
  ANCHORS: [
    'anchors-1.1.0',
    'e842b11e6428317f7cfd49d357e4d5b23f898785a93e962092851484dcd51b3a',
  ],
  SHELF: [
    '3.1.0',
    '7f74898f0056e7e01fbaaa9c8ffb57c7a84997a91587b82f41029027a79e9964',
  ],
} as const;

for (const mode of SCRATCH_MODES) {
  test(`${mode}: архив дословный, новая система без старых квот`, () => {
    const [version, digest] = archived[mode];
    const old = readFileSync(
      new URL(
        `../../../../prisma/script/scratch/${version}.txt`,
        import.meta.url
      ),
      'utf8'
    );
    expect(createHash('sha256').update(old).digest('hex')).toBe(digest);
    const system = buildScratchSystem(mode);
    expect(system.length).toBeLessThan(old.length / 2);
    expect(system).not.toMatch(
      /двенадцать|четыре строки|звезда своего района|десять ударов|двух-трёх слов/i
    );
    expect(system).toContain('Не копируй и не переводи');
    expect(system).toContain('не калькируй');
  });
}

test('режимы различают конкретную находку и свободное письмо', () => {
  expect(buildScratchSystem('ANCHORS')).toContain('Перенеси этот эффект');
  expect(buildScratchSystem('SHELF')).toContain(
    'без привязки к отдельным строкам'
  );
});
