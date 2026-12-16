import {
  type RewriteUserSection,
  ROLE_LABELS,
} from '~/modules/ai/rewrite/request';
import type {
  ScratchChunk,
  ScratchCollagePart,
} from '~/modules/ai/scratch/pick';
import type {
  LyricDelivery,
  LyricEnergy,
  LyricMood,
} from '~/modules/lyrics/lyric-facets';
import {
  paragraphsForRole,
  SECOND_HOOK_INDEX,
  TRACK_FRAME,
  type TrackFormQuotas,
} from '~/modules/lyrics/track-assemble';

/** Части с кусками, без второго хука — как склейка в «Поправить ИИ». */
const filledParts = (parts: readonly ScratchCollagePart[]) =>
  parts.filter(
    (part, index) => index !== SECOND_HOOK_INDEX && part.chunks.length > 0
  );

export const collageChunks = (
  parts: readonly ScratchCollagePart[]
): ScratchChunk[] => filledParts(parts).flatMap((part) => part.chunks);

/** Кусок — строфа; карточек артистов и эталонов под частью нет. */
export const collageSections = (
  parts: readonly ScratchCollagePart[]
): RewriteUserSection[] =>
  filledParts(parts).map((part) => ({
    label: ROLE_LABELS[part.role],
    text: part.chunks.map((chunk) => chunk.lines.join('\n')).join('\n\n'),
    artists: [],
    relaxed: false,
  }));

export const collageText = (parts: readonly ScratchCollagePart[]): string =>
  collageSections(parts)
    .map((section) => `[${section.label}]\n${section.text}`)
    .join('\n\n');

export type ScratchSource = {
  textId: number;
  artistName: string;
  title: string | null;
};

/** Тексты склейки по разу, в порядке появления. */
export const collageSources = (
  parts: readonly ScratchCollagePart[]
): ScratchSource[] => {
  const seen = new Set<number>();

  return collageChunks(parts).flatMap((chunk) => {
    if (seen.has(chunk.textId)) {
      return [];
    }

    seen.add(chunk.textId);
    return [
      {
        textId: chunk.textId,
        artistName: chunk.artistName,
        title: chunk.title,
      },
    ];
  });
};

const MOOD: Record<LyricMood, string> = {
  AGGRESSION: 'агрессия, давление, резкость',
  LONGING: 'тоска, нехватка, эмоциональная дистанция',
  IRONY: 'ирония, самоирония, неожиданные реакции',
  TENDERNESS: 'нежность, близость, мягкость',
  BRAVADO: 'бравада, уверенность, демонстративность',
  ANXIETY: 'тревога, нестабильность, напряжение',
  COLD: 'холод, отстранённость, эмоциональная сдержанность',
  EUPHORIA: 'эйфория, подъём, возбуждение',
};

const DELIVERY: Record<LyricDelivery, string> = {
  PUNCH: 'панч — смысловые акценты, неожиданные повороты, точные формулировки',
  FLOW: 'флоу — речевой ритм, внутренние созвучия, движение фразы',
  HOOK: 'запоминаемость, повторяемость, музыкальная выразительность',
  SPOKEN: 'живая разговорная речь, интонации, реплики и паузы',
  TUNE: 'напев — мелодические фразы, протяжные гласные, фонетика, воздух',
  ADLIB:
    'адлибы — короткие голосовые реакции, эхо, дополнительные ритмические акценты',
  TONGUE_TWISTER:
    'скороговорка — плотная артикуляция, внутренние рифмы, быстрые последовательности слогов',
};

const ENERGY: Record<LyricEnergy, string> = {
  WHISPER: 'шёпот, минимальное давление',
  QUIET: 'тихая, сдержанная подача',
  EVEN: 'ровная энергия',
  LOUD: 'выраженный напор',
  SCREAM: 'крик, срыв, резкая интенсивность',
};

export const formatScratchFacets = (facets: {
  moods: LyricMood[];
  deliveries: LyricDelivery[];
  energies: LyricEnergy[];
}): string => {
  const { moods, deliveries, energies } = facets;
  const lines: string[] = [];
  if (moods.length) {
    lines.push(`Настроение: ${moods.map((key) => MOOD[key]).join('; ')}`);
  }
  if (deliveries.length) {
    lines.push(`Подача: ${deliveries.map((key) => DELIVERY[key]).join('; ')}`);
  }
  if (energies.length) {
    lines.push(
      `Энергия исполнения: ${energies.map((key) => ENERGY[key]).join('; ')}`
    );
  }
  if (moods.length + deliveries.length + energies.length > 1) {
    lines.push(
      'Эти ориентиры можно сочетать и чередовать по ходу трека. Не обязательно совмещать их в каждой строке.'
    );
  }
  return lines.join('\n');
};

const formatForm = (form: TrackFormQuotas) => {
  const parts = TRACK_FRAME.flatMap((role, index) => {
    const count = paragraphsForRole(form, role);
    if (!count) {
      return [];
    }
    const repeat = index === SECOND_HOOK_INDEX ? ' (повтор первого хука)' : '';
    return [`[${ROLE_LABELS[role]}] — ${count * 4}${repeat}`];
  });
  return `Форма трека по порядку, число строк в каждой части:\n${parts.join('\n')}`;
};

export const buildScratchUser = (input: {
  theme: string;
  authorPrompt: string;
  facetBlock: string;
  form: TrackFormQuotas;
  parts: readonly ScratchCollagePart[];
}): string => {
  const prompt = input.authorPrompt.trim();
  return [
    `Тема трека: ${input.theme}`,
    input.facetBlock,
    formatForm(input.form),
    prompt &&
      `Творческие предпочтения автора задают художественный вкус, характер языка и общую эстетику. Они не подменяют тему и выбранные параметры конкретного трека.\n\n${prompt}`,
    `Склейка с примерами. Её объём и состав частей не определяют форму трека.\n${collageText(input.parts)}`,
  ]
    .filter(Boolean)
    .join('\n\n');
};
