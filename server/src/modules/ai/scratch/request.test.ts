import { describe, expect, test } from 'bun:test';

import type {
  ScratchChunk,
  ScratchCollagePart,
} from '~/modules/ai/scratch/pick';
import {
  buildScratchUser,
  collageSources,
  collageText,
  formatScratchFacets,
} from '~/modules/ai/scratch/request';

const chunk = (
  textId: number,
  artistName: string,
  lines: string[]
): ScratchChunk => ({
  textId,
  artistId: textId,
  artistName,
  title: `трек ${textId}`,
  lines,
});

const verse = [
  chunk(1, 'Markul', [
    'Я вроде бы свободен, но нет воли',
    'строка 2',
    'строка 3',
  ]),
  chunk(2, 'Платина', ['Ты поверь мне, это не любовь', 'строка 2', 'строка 3']),
];
const hook = [chunk(3, 'Платина', ['Снова ты одна, Валентина', 'х2', 'х3'])];

const PARTS: ScratchCollagePart[] = [
  { role: 'INTRO', chunks: [] },
  { role: 'VERSE', chunks: verse },
  { role: 'HOOK', chunks: hook },
  { role: 'VERSE', chunks: [chunk(1, 'Markul', ['ещё кусок', 'a', 'b'])] },
  { role: 'BRIDGE', chunks: [] },
  { role: 'HOOK', chunks: hook },
];

describe('склейка «С нуля» в запросе', () => {
  test('части с метками, кусок — строфа, второго хука нет', () => {
    const text = collageText(PARTS);

    expect(text.startsWith('[Куплет]\nЯ вроде бы свободен')).toBe(true);
    expect(text).toContain('строка 3\n\nТы поверь мне');
    expect(text.match(/\[Хук\]/g)).toHaveLength(1);
    expect(text).not.toContain('[Интро]');
  });

  test('источники — тексты по разу, в порядке появления', () => {
    expect(collageSources(PARTS).map((source) => source.textId)).toEqual([
      1, 2, 3,
    ]);
  });

  test('в запросе тема, портрет и склейка, без карточек и эталонов', () => {
    const user = buildScratchUser({
      theme: 'фальшивая',
      authorPrompt: 'Dope Den',
      form: { intro: 0, verse: 8, hook: 4, bridge: 0 },
      facetBlock: formatScratchFacets({
        moods: ['LONGING', 'IRONY'],
        deliveries: ['TUNE', 'FLOW', 'PUNCH'],
        energies: ['QUIET', 'LOUD'],
      }),
      parts: PARTS,
    });

    expect(user).toContain('Тема трека: фальшивая');
    expect(user).toContain('Dope Den');
    expect(user).toContain(
      '[Куплет] — 32\n[Хук] — 16\n[Куплет] — 32\n[Хук] — 16 (повтор первого хука)'
    );
    expect(user).toContain(collageText(PARTS));
    expect(user).toMatch(/Настроение: тоска.*ирония/);
    expect(user).toMatch(/Подача: напев.*флоу.*панч/);
    expect(user).toMatch(/Энергия исполнения: тихая.*напор/);
    expect(user).toContain('чередовать');
    expect(user).not.toMatch(/редактор|правк|Платина|Markul/);
    expect(user).not.toContain('Эталон');
    expect(user).not.toContain('Ориентиры этой части');
  });
});

test('произвольная форма не зависит от наполнения частей, пустые блоки скрыты', () => {
  const user = buildScratchUser({
    theme: 'день',
    authorPrompt: '  ',
    parts: [],
    facetBlock: formatScratchFacets({
      moods: [],
      deliveries: [],
      energies: [],
    }),
    form: { intro: 1, verse: 2, hook: 0, bridge: 3 },
  });
  expect(user).toContain(
    '[Интро] — 4\n[Куплет] — 8\n[Куплет] — 8\n[Бридж] — 12'
  );
  expect(user).not.toMatch(
    /Хук|повтор первого|Настроение|Подача|Энергия|предпочтения|ориентиры/
  );
});
