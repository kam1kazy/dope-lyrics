import fs from 'fs';
import path from 'path';
import { isDeepStrictEqual, parseArgs } from 'util';

import { env } from '~/config/env';
import { prisma } from '~/infrastructure/prisma';
import {
  buildCompletionBody,
  isAiConfigured,
} from '~/modules/ai/model/polza.client';
import { findCloseLines } from '~/modules/ai/scratch/close';
import {
  isScratchMode,
  SCRATCH_FRAME_VERSIONS,
} from '~/modules/ai/scratch/frame';
import { hasLink } from '~/modules/ai/scratch/pick';
import {
  collageChunks,
  collageSources,
  collageText,
} from '~/modules/ai/scratch/request';
import {
  buildScratchRequest,
  callScratch,
  type ScratchFacetsInput,
  scratchFrameVersion,
  type ScratchOptions,
  type ScratchRequest,
} from '~/modules/ai/scratch/scratch.service';
import {
  DEFAULT_TRACK_FORM_QUOTAS,
  SECOND_HOOK_INDEX,
  type TrackFormQuotas,
} from '~/modules/lyrics/track-assemble';

const OUT_DIR = path.resolve(__dirname, '../../.ai-probe/scratch');

const USAGE = [
  'Прогон «С нуля» тем же запросом, что в приложении.',
  '',
  'bun run ai:scratch --themes themes.json [--pick | --dry] [-n 3] [--only t1] [--prompt файл.txt] [--artist 3] [--text 12] [--label rc1] [--seed 1] [--system файл.txt] [--mode anchors]',
  '',
  '  --themes         JSON: [{ "id": "t1", "theme": "…", "facets": { "moods": [...], "deliveries": [...], "energies": [...] }, "form"?: {...} }]',
  '  --only           id темы из файла, можно несколько',
  '  --pick           только склейка из полки, модель не вызывать',
  '  --dry            записать каждый запрос без вызова модели',
  '  --replay файл    вместо --themes: повторить один .request.json с прежним материалом',
  '  --no-facets      убрать явные грани из сообщения, сохранив подбор',
  '  -n               прогонов на тему (по умолчанию 3, при --replay 1)',
  '  --prompt         файл с промптом вместо текущего; пустой файл — без портрета',
  '  --artist/--text  фильтр «Артисты» / «Тексты», можно несколько',
  '  --label          метка файлов (по умолчанию версия рамки)',
  '  --seed           зерно подбора: прогон i берёт seed + i, одна склейка для разных вариантов',
  '  --system         файл с системной частью вместо рамки — проверить правило до правки кода',
  '  --mode           shelf («Приёмы») или anchors («Якоря», по умолчанию)',
  '',
  'Без --pick и --dry зовёт polza — только по слову автора. Файлы — в server/.ai-probe/scratch/<тема>/.',
].join('\n');

const { values } = parseArgs({
  options: {
    themes: { type: 'string' },
    replay: { type: 'string' },
    'no-facets': { type: 'boolean', default: false },
    only: { type: 'string', multiple: true },
    pick: { type: 'boolean', default: false },
    dry: { type: 'boolean', default: false },
    n: { type: 'string', short: 'n' },
    prompt: { type: 'string' },
    artist: { type: 'string', multiple: true },
    text: { type: 'string', multiple: true },
    label: { type: 'string' },
    seed: { type: 'string' },
    system: { type: 'string' },
    mode: { type: 'string' },
    help: { type: 'boolean', short: 'h', default: false },
  },
});

type ProbeTheme = {
  id: string;
  theme: string;
  facets: ScratchFacetsInput;
  form: TrackFormQuotas;
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const strings = (value: unknown): string[] =>
  Array.isArray(value)
    ? value.filter((item): item is string => typeof item === 'string')
    : [];

const readThemes = (file: string): ProbeTheme[] => {
  const raw: unknown = JSON.parse(fs.readFileSync(file, 'utf8'));
  if (!Array.isArray(raw)) {
    throw new Error('Файл тем — массив');
  }

  return raw.filter(isRecord).map((item) => {
    const facets = isRecord(item.facets) ? item.facets : {};
    const form = isRecord(item.form) ? item.form : {};
    const count = (key: keyof TrackFormQuotas): number =>
      typeof form[key] === 'number'
        ? form[key]
        : DEFAULT_TRACK_FORM_QUOTAS[key];

    return {
      id: String(item.id),
      theme: String(item.theme),
      facets: {
        moods: strings(facets.moods),
        deliveries: strings(facets.deliveries),
        energies: strings(facets.energies),
      },
      form: {
        intro: count('intro'),
        verse: count('verse'),
        hook: count('hook'),
        bridge: count('bridge'),
      },
    };
  });
};

/** mulberry32: одинаковое зерно — одинаковая склейка. */
const seeded = (seed: number) => {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let next = Math.imul(state ^ (state >>> 15), 1 | state);
    next = (next + Math.imul(next ^ (next >>> 7), 61 | next)) ^ next;
    return ((next ^ (next >>> 14)) >>> 0) / 4294967296;
  };
};

const runs = Number(values.n ?? (values.replay ? 1 : 3));
const seed = values.seed === undefined ? undefined : Number(values.seed);
const system = values.system
  ? fs.readFileSync(values.system, 'utf8')
  : undefined;
const mode = (values.mode ?? 'anchors').toUpperCase();
const artistIds = (values.artist ?? []).map(Number);
const textIds = (values.text ?? []).map(Number);

if (
  values.help ||
  Boolean(values.themes) === Boolean(values.replay) ||
  (values.replay &&
    (values.pick ||
      values.prompt ||
      values.seed ||
      values.mode ||
      values.artist ||
      values.text ||
      values.only)) ||
  [...artistIds, ...textIds].some((id) => !Number.isInteger(id)) ||
  !isScratchMode(mode) ||
  !Number.isInteger(runs) ||
  (seed !== undefined && !Number.isInteger(seed)) ||
  runs < 1
) {
  console.log(USAGE);
  process.exit(values.help ? 0 : 1);
}

const callsModel = !values.pick && !values.dry;
if (callsModel && !isAiConfigured()) {
  console.error('ИИ не настроен: нет ключа, адреса или модели в env сервера');
  process.exit(1);
}

const bodyFor = (request: ScratchRequest) =>
  buildCompletionBody({
    system: request.system,
    user: request.user,
    maxTokens: env.AI_MAX_TOKENS,
  });

type Snapshot = {
  theme: ProbeTheme;
  mode: ScratchRequest['mode'];
  promptId: number | null;
  parts: ScratchRequest['parts'];
  facetBlock: string;
  body: ReturnType<typeof bodyFor>;
  frameVersion: string;
  seed?: number;
};

const restore = (saved: Snapshot): ScratchRequest => {
  const { parts, mode, promptId, facetBlock, body } = saved;
  const request = {
    theme: saved.theme.theme.trim(),
    mode,
    promptId,
    parts,
    facetBlock,
    chunks: collageChunks(parts),
    sources: collageSources(parts),
    collage: collageText(parts),
    system: body.messages[0].content,
    user: body.messages[1].content,
  };
  if (!isScratchMode(mode) || !isDeepStrictEqual(bodyFor(request), body)) {
    throw new Error(
      'Проверьте формат снимка, модель и лимит токенов. Параметры запроса изменились.'
    );
  }
  return request;
};

const saved: Snapshot | undefined = values.replay
  ? JSON.parse(fs.readFileSync(values.replay, 'utf8'))
  : undefined;
const owner =
  saved && !callsModel
    ? null
    : await prisma.users.findFirst({
        where: { role: 'OWNER' },
        orderBy: { id: 'asc' },
        select: { id: true },
      });
if (!owner && (!saved || callsModel)) {
  throw new Error('Нет пользователя с ролью OWNER');
}

const only = new Set(values.only ?? []);
const themes = saved
  ? [saved.theme]
  : readThemes(values.themes!).filter(
      (item) => only.size === 0 || only.has(item.id)
    );
const options: ScratchOptions = {
  prompt: values.prompt
    ? { id: null, text: fs.readFileSync(values.prompt, 'utf8') }
    : undefined,
};
const fileName = (name: string) => {
  if (!name || name === '.' || name === '..' || path.basename(name) !== name) {
    throw new Error('Некорректное имя темы или метки');
  }
  return name;
};

for (const item of themes) {
  const dir = path.join(OUT_DIR, fileName(item.id));
  fs.mkdirSync(dir, { recursive: true });
  const input = {
    theme: item.theme,
    form: item.form,
    facets: item.facets,
    references: { artistIds, textIds },
    mode,
  };

  if (values.pick) {
    const label = fileName(values.label ?? SCRATCH_FRAME_VERSIONS[mode]);
    const report: string[] = [`=== ${item.id}: ${item.theme}`];
    for (let run = 1; run <= runs; run += 1) {
      const request = await buildScratchRequest(owner!.id, input, {
        ...options,
        random: seed === undefined ? undefined : seeded(seed + run - 1),
      });
      report.push(`  прогон ${run}`);
      for (const part of request.parts.slice(0, SECOND_HOOK_INDEX)) {
        if (part.chunks.length === 0) {
          continue;
        }
        report.push(`    [${part.role}]`);
        for (const chunk of part.chunks) {
          const body = chunk.lines.join('\n');
          report.push(
            `      ${chunk.artistName} — «${chunk.title ?? '—'}»${hasLink(body) ? ' · СВЯЗЬ' : ''}`,
            ...chunk.lines.map((line) => `        ${line}`)
          );
        }
      }
    }
    fs.writeFileSync(path.join(dir, `${label}.pick.txt`), report.join('\n'));
    console.log(report.join('\n'));
    continue;
  }

  const sourcesLine = (sources: ScratchRequest['sources']) =>
    sources
      .map(({ artistName, title }) => `${artistName} — «${title ?? '—'}»`)
      .join('; ');
  const results = await Promise.allSettled(
    Array.from({ length: runs }, async (_, index) => {
      const runSeed = saved
        ? saved.seed
        : seed === undefined
          ? undefined
          : seed + index;
      const fresh = saved
        ? restore(saved)
        : await buildScratchRequest(owner!.id, input, {
            ...options,
            random: runSeed === undefined ? undefined : seeded(runSeed),
          });
      if (system !== undefined) {
        fresh.system = system;
      }
      if (values['no-facets'] && fresh.facetBlock) {
        const head = `Тема трека: ${fresh.theme}\n\n`;
        const prefix = head + fresh.facetBlock + '\n\n';
        if (!fresh.user.startsWith(prefix)) {
          throw new Error('Блок граней не найден в снимке');
        }
        fresh.user = head + fresh.user.slice(prefix.length);
        fresh.facetBlock = '';
      }

      const frameVersion = scratchFrameVersion(fresh);
      const label = fileName(
        values.label ??
          frameVersion +
            (saved ? '-replay' : '') +
            (values['no-facets'] ? '-no-facets' : '')
      );
      const base = path.join(dir, `${label}-${index + 1}`);
      const snapshot: Snapshot = {
        theme: item,
        seed: runSeed,
        mode: fresh.mode,
        frameVersion,
        promptId: fresh.promptId,
        parts: fresh.parts,
        facetBlock: fresh.facetBlock,
        body: bodyFor(fresh),
      };
      fs.writeFileSync(
        `${base}.request.json`,
        JSON.stringify(snapshot, null, 2)
      );
      if (index === 0) {
        fs.writeFileSync(
          path.join(dir, `${label}.request.txt`),
          `FRAME ${frameVersion}\nИСТОЧНИКИ ${sourcesLine(fresh.sources)}\n\n=== SYSTEM\n${fresh.system}\n\n=== USER\n${fresh.user}\n`
        );
      }
      if (values.dry) {
        return;
      }

      const { value } = await callScratch(owner!.id, fresh);
      const close = findCloseLines(value, fresh.chunks)
        .map(
          (item) => `  ${item.line}: ${item.artistName} — ${item.sourceLine}`
        )
        .join('\n');
      fs.writeFileSync(
        `${base}.txt`,
        `ИСТОЧНИКИ ${sourcesLine(fresh.sources)}\nБЛИЗКО\n${close || '  —'}\n\n${value}\n\n=== СКЛЕЙКА\n${fresh.collage}\n`
      );
    })
  );
  const failed = results.filter(
    (result): result is PromiseRejectedResult => result.status === 'rejected'
  );
  for (const result of failed) {
    const reason: unknown = result.reason;
    console.error(
      `${item.id}: ${reason instanceof Error ? reason.message : String(reason)}`
    );
  }
  if (failed.length) {
    process.exitCode = 1;
  }
  console.log(`${item.id}: ${runs - failed.length}/${runs} → ${dir}`);
}

await prisma.$disconnect();
