/**
 * Shared CBT & Penugasan Question Normalization / Merging Helpers
 * Used across server.ts, autoSyncEngine, cbtGoogleSheetService, BankSoalTab,
 * AiGeneratorKartuSoalView, penugasanScoring, and syncAllData to guarantee:
 * - No `DetailSoalID: SOAL-...-NaN` from string `q.id`
 * - No empty `""` shadowing populated `KunciJawaban`/`CorrectAnswer`
 * - No silent `'a'` fallback overwriting blank/unknown keys
 * - No dropped `Pertanyaan` / `Options` across partial `BANK_SOAL.SoalJSON` vs `SOAL` splits
 */

export function isMeaningfulValue(val: any): boolean {
  if (val === undefined || val === null) return false;
  if (typeof val === 'string') {
    const t = val.trim();
    return t !== '' && t !== 'undefined' && t !== 'null';
  }
  if (Array.isArray(val)) return val.length > 0;
  if (typeof val === 'object') return Object.keys(val).length > 0;
  return true;
}

export function pickNonEmptyString(...candidates: any[]): string {
  for (const val of candidates) {
    if (val === undefined || val === null) continue;
    if (typeof val === 'string') {
      const t = val.trim();
      if (t !== '' && t !== 'undefined' && t !== 'null') return t;
    } else if (typeof val === 'number' || typeof val === 'boolean') {
      return String(val);
    }
  }
  return '';
}

export function resolvePositiveQuestionNumber(q: any, fallbackIndex = 0): number {
  if (!q || typeof q !== 'object') return fallbackIndex + 1;
  const numCandidates = [
    q.NomorSoal,
    q.nomorSoal,
    q.nomor,
    q.Nomor,
    q.subKe,
    q['sub Ke'],
    q.id
  ];
  for (const cand of numCandidates) {
    if (cand === undefined || cand === null || typeof cand === 'boolean') continue;
    const s = String(cand).trim();
    if (!s) continue;
    // Only accept pure/numeric values or numbers (never "SOAL-..." strings which produce NaN)
    if (/^\d+$/.test(s)) {
      const n = Number(s);
      if (Number.isFinite(n) && n > 0) return n;
    }
    if (typeof cand === 'number' && Number.isFinite(cand) && cand > 0) {
      return Math.floor(cand);
    }
  }
  // Extract trailing number from DetailSoalID / SOAL_ID (e.g., "SOAL-CBT-PAI-K6-12" -> 12)
  const idCandidates = [q.DetailSoalID, q.detailSoalId, q.SOAL_ID, q.soalId, q.id];
  for (const idVal of idCandidates) {
    const s = String(idVal || '').trim();
    if (!s || /-nan$/i.test(s)) continue;
    const m = s.match(/-(\d{1,4})$/);
    if (m) {
      const n = Number(m[1]);
      if (Number.isFinite(n) && n > 0) return n;
    }
  }
  return fallbackIndex + 1;
}

export function extractQuestionText(q: any): string {
  if (!q || typeof q !== 'object') return '';
  const raw = pickNonEmptyString(
    q.PERTANYAAN,
    q.Pertanyaan,
    q.pertanyaan,
    q.Soal,
    q.soal,
    q.Content,
    q.content,
    q.Question,
    q.question
  );
  if (!raw || raw === '-') return '';
  return raw;
}

export function extractQuestionType(q: any): string {
  if (!q || typeof q !== 'object') return 'PG';
  return pickNonEmptyString(q.TIPE, q.TipeSoal, q.tipeSoal, q.Tipe, q.tipe, q.Type, q.type) || 'PG';
}

export function normalizeCanonicalQuestionType(rawTipe: any): string {
  const s = String(rawTipe || '')
    .trim()
    .toUpperCase()
    .replace(/[-_/]+/g, ' ')
    .replace(/\s+/g, ' ');
  if (!s) return 'PG';
  if (s === 'PG' || s === 'PILIHAN GANDA' || s === 'MULTIPLE CHOICE') return 'PG';
  if (s === 'PG KOMPLEKS' || s === 'PILIHAN GANDA KOMPLEKS' || s === 'KOMPLEKS' || s === 'MCMA') return 'PG_KOMPLEKS';
  if (s === 'BS' || s === 'BENAR SALAH' || s === 'TRUE FALSE') return 'BS';
  if (s === 'JODOH' || s === 'MENJODOHKAN' || s === 'MATCHING' || s === 'PASANGAN') return 'JODOH';
  if (s === 'ISIAN' || s === 'ISIAN SINGKAT' || s === 'SHORT ANSWER') return 'Isian';
  if (s === 'ESAI' || s === 'ESSAY' || s === 'URAIAN') return 'Esai';
  return String(rawTipe || 'PG').trim();
}

export function extractQuestionKey(q: any): any {
  if (!q || typeof q !== 'object') return '';
  const candidates = [
    q.CorrectAnswer,
    q.correctAnswer,
    q.KunciJawaban,
    q.kunciJawaban,
    q.kunci,
    q.Kunci,
    q.KUNCI,
    q.JawabanBenar,
    q.jawabanBenar,
    q.key,
    q.Key,
    q.contohJawabanIdeal,
    q.ContohJawaban,
    q.contohJawaban
  ];
  for (const c of candidates) {
    if (c === undefined || c === null) continue;
    if (typeof c === 'string') {
      const t = c.trim();
      if (t !== '' && t !== '[]' && t !== '{}' && t !== 'undefined' && t !== 'null') {
        return t;
      }
    } else if (Array.isArray(c) && c.length > 0) {
      return c;
    } else if (typeof c === 'object' && Object.keys(c).length > 0) {
      return c;
    } else if (typeof c === 'number' || typeof c === 'boolean') {
      return String(c);
    }
  }
  return '';
}

export function serializeQuestionKey(rawKey: any): string {
  if (rawKey === undefined || rawKey === null) return '';
  if (typeof rawKey === 'string') {
    const t = rawKey.trim();
    if (!t || t === '[]' || t === '{}' || t === 'undefined' || t === 'null') return '';
    return t;
  }
  if (Array.isArray(rawKey) || typeof rawKey === 'object') {
    try {
      const s = JSON.stringify(rawKey);
      return s === '[]' || s === '{}' ? '' : s;
    } catch {
      return '';
    }
  }
  return String(rawKey);
}

export function extractQuestionOptions(q: any): {
  parsedOptions: any[];
  opsiObj: { a: string; b: string; c: string; d: string; e: string };
} {
  let parsedOptions: any[] = [];
  const rawOptionSources = [q?.Options, q?.options, q?.OptionsJSON, q?.optionsJson];
  for (const src of rawOptionSources) {
    if (Array.isArray(src) && src.length > 0) {
      parsedOptions = src;
      break;
    }
    if (typeof src === 'string') {
      const trimmed = src.trim();
      if (trimmed && trimmed !== '[]' && trimmed !== '{}' && trimmed.startsWith('[')) {
        try {
          const p = JSON.parse(trimmed);
          if (Array.isArray(p) && p.length > 0) {
            parsedOptions = p;
            break;
          }
        } catch {
          // ignore invalid JSON
        }
      }
    }
  }

  let opsiObj = {
    a: pickNonEmptyString(q?.opsi?.a, q?.opsi?.A, q?.PilihanA, q?.pilihanA, q?.opsiA, q?.OPSI_A, q?.a),
    b: pickNonEmptyString(q?.opsi?.b, q?.opsi?.B, q?.PilihanB, q?.pilihanB, q?.opsiB, q?.OPSI_B, q?.b),
    c: pickNonEmptyString(q?.opsi?.c, q?.opsi?.C, q?.PilihanC, q?.pilihanC, q?.opsiC, q?.OPSI_C, q?.c),
    d: pickNonEmptyString(q?.opsi?.d, q?.opsi?.D, q?.PilihanD, q?.pilihanD, q?.opsiD, q?.OPSI_D, q?.d),
    e: pickNonEmptyString(q?.opsi?.e, q?.opsi?.E, q?.PilihanE, q?.pilihanE, q?.opsiE, q?.OPSI_E, q?.e)
  };

  if (parsedOptions.length > 0 && typeof parsedOptions[0] === 'string') {
    if (!opsiObj.a) opsiObj.a = String(parsedOptions[0] || '');
    if (!opsiObj.b) opsiObj.b = String(parsedOptions[1] || '');
    if (!opsiObj.c) opsiObj.c = String(parsedOptions[2] || '');
    if (!opsiObj.d) opsiObj.d = String(parsedOptions[3] || '');
    if (!opsiObj.e) opsiObj.e = String(parsedOptions[4] || '');
  } else if (parsedOptions.length === 0) {
    const fromCols = [opsiObj.a, opsiObj.b, opsiObj.c, opsiObj.d, opsiObj.e].filter(Boolean);
    if (fromCols.length > 0) parsedOptions = fromCols;
  }

  return { parsedOptions, opsiObj };
}

function isNaNDetailId(q: any): boolean {
  const id = String(q?.DetailSoalID || q?.detailSoalId || q?.SOAL_ID || q?.id || '').trim();
  return /-nan$/i.test(id);
}

/**
 * Merges questions from `BANK_SOAL.SoalJSON` and Sheet `SOAL` for a single package.
 * - Eliminates `-NaN` duplicates and blank-question rows
 * - Unions partial splits (e.g. when `SoalJSON` only has #21..30 and `SOAL` has #1..30, or `SoalJSON` has #1..30 and `SOAL` only has 1 broken row)
 * - Always prefers non-empty Pertanyaan, richer TipeSoal/Options, and non-empty KunciJawaban
 */
export function mergeBankAndSheetQuestions(
  soalJsonList: any[],
  sheetSoalRows: any[],
  bankId: string
): any[] {
  const rawA = Array.isArray(soalJsonList) ? soalJsonList : [];
  const rawB = Array.isArray(sheetSoalRows) ? sheetSoalRows : [];

  type Entry = {
    orderNum: number;
    textSig: string;
    item: any;
  };

  const mergedByKey = new Map<string, Entry>();
  const textToKey = new Map<string, string>();

  const ingest = (raw: any, idx: number, source: 'json' | 'sheet') => {
    if (!raw || typeof raw !== 'object') return;
    const text = extractQuestionText(raw);
    if (!text) return; // Never keep rows with empty Pertanyaan

    const isNan = isNaNDetailId(raw);
    const resolvedNum = resolvePositiveQuestionNumber(raw, idx);
    const normSig = text.toLowerCase().replace(/\s+/g, ' ').slice(0, 90);

    // If this row has `-NaN` and the same question text already exists cleanly, skip the duplicate phantom
    if (isNan && textToKey.has(normSig)) {
      return;
    }

    const matchKey = textToKey.get(normSig) || `num:${resolvedNum}`;
    const existing = mergedByKey.get(matchKey);

    const { parsedOptions, opsiObj } = extractQuestionOptions(raw);
    const extractedKey = extractQuestionKey(raw);
    const keyStr = serializeQuestionKey(extractedKey);
    const tipeRaw = extractQuestionType(raw);
    const pemb = pickNonEmptyString(raw.pembahasan, raw.PembahasanRasional, raw.Pembahasan);
    const contoh = pickNonEmptyString(raw.contohJawabanIdeal, raw.ContohJawaban, raw.contohJawaban);
    const rubrik = pickNonEmptyString(raw.rubrikPenilaian, raw.Rubrik, raw.rubrik);
    const gambar = pickNonEmptyString(raw.GAMBAR_URL, raw.GambarIlustrasiUrl, raw.LinkGambar, raw.GambarURL, raw.gambar, raw.gambarUrl, raw.imageUrl);
    const cleanDetailId = !isNan
      ? pickNonEmptyString(raw.DetailSoalID, raw.SOAL_ID, `SOAL-${bankId}-${resolvedNum}`)
      : `SOAL-${bankId}-${resolvedNum}`;

    if (!existing) {
      const normalized = {
        ...raw,
        id: resolvedNum,
        NomorSoal: resolvedNum,
        SOAL_ID: cleanDetailId,
        DetailSoalID: cleanDetailId,
        BankSoalID: pickNonEmptyString(raw.BankSoalID, raw.bankSoalId, bankId),
        MAPEL_ID: pickNonEmptyString(raw.MAPEL_ID, raw.mapelId, bankId),
        UjianID: pickNonEmptyString(raw.UjianID, raw.ujianId, bankId),
        Pertanyaan: text,
        PERTANYAAN: text,
        pertanyaan: text,
        TipeSoal: tipeRaw,
        TIPE: normalizeCanonicalQuestionType(tipeRaw),
        tipe: tipeRaw,
        Options: parsedOptions,
        options: parsedOptions,
        OptionsJSON: JSON.stringify(parsedOptions),
        opsi: opsiObj,
        PilihanA: opsiObj.a,
        PilihanB: opsiObj.b,
        PilihanC: opsiObj.c,
        PilihanD: opsiObj.d,
        PilihanE: opsiObj.e,
        CorrectAnswer: extractedKey || '',
        KunciJawaban: keyStr,
        kunci: keyStr,
        PembahasanRasional: pemb,
        pembahasan: pemb,
        ContohJawaban: contoh,
        contohJawabanIdeal: contoh,
        Rubrik: rubrik,
        rubrikPenilaian: rubrik,
        GAMBAR_URL: gambar,
        GambarIlustrasiUrl: gambar,
        LinkGambar: gambar,
        Bobot: Number(raw.BOBOT ?? raw.Bobot ?? raw.bobot ?? 5) || 5,
        BOBOT: Number(raw.BOBOT ?? raw.Bobot ?? raw.bobot ?? 5) || 5,
        bobot: Number(raw.BOBOT ?? raw.Bobot ?? raw.bobot ?? 5) || 5
      };
      mergedByKey.set(matchKey, { orderNum: resolvedNum, textSig: normSig, item: normalized });
      if (!textToKey.has(normSig)) textToKey.set(normSig, matchKey);
      return;
    }

    // Merge richer fields from second source into existing entry
    const cur = existing.item;
    const curOpts = extractQuestionOptions(cur);
    const mergedOptsArr = parsedOptions.length > curOpts.parsedOptions.length
      ? parsedOptions
      : (parsedOptions.length > 0 && typeof parsedOptions[0] === 'object' && typeof curOpts.parsedOptions[0] !== 'object'
        ? parsedOptions
        : curOpts.parsedOptions);
    const mergedOpsiObj = {
      a: curOpts.opsiObj.a || opsiObj.a,
      b: curOpts.opsiObj.b || opsiObj.b,
      c: curOpts.opsiObj.c || opsiObj.c,
      d: curOpts.opsiObj.d || opsiObj.d,
      e: curOpts.opsiObj.e || opsiObj.e
    };
    const finalOpts = mergedOptsArr.length > 0
      ? mergedOptsArr
      : [mergedOpsiObj.a, mergedOpsiObj.b, mergedOpsiObj.c, mergedOpsiObj.d, mergedOpsiObj.e].filter(Boolean);

    const curKey = extractQuestionKey(cur);
    const curKeyStr = serializeQuestionKey(curKey);
    const chosenRawKey = curKeyStr ? curKey : extractedKey;
    const chosenKeyStr = curKeyStr || keyStr;

    // Prefer more specific type (e.g. PG_KOMPLEKS / BS / JODOH over generic PG / Pilihan Ganda)
    const curCanonType = normalizeCanonicalQuestionType(cur.TipeSoal || cur.TIPE);
    const newCanonType = normalizeCanonicalQuestionType(tipeRaw);
    const isGenericType = (t: string) => t === 'PG' || t === '';
    const chosenTipe = isGenericType(curCanonType) && !isGenericType(newCanonType)
      ? tipeRaw
      : (cur.TipeSoal || tipeRaw);

    const chosenPemb = pickNonEmptyString(cur.PembahasanRasional, cur.pembahasan, pemb);
    const chosenContoh = pickNonEmptyString(cur.ContohJawaban, cur.contohJawabanIdeal, contoh);
    const chosenRubrik = pickNonEmptyString(cur.Rubrik, cur.rubrikPenilaian, rubrik);
    const chosenGambar = pickNonEmptyString(cur.GAMBAR_URL, cur.GambarIlustrasiUrl, gambar);
    const chosenDetailId = isNaNDetailId({ DetailSoalID: cur.DetailSoalID }) && !isNan
      ? cleanDetailId
      : cur.DetailSoalID;

    existing.item = {
      ...raw,
      ...cur,
      id: existing.orderNum,
      NomorSoal: existing.orderNum,
      SOAL_ID: chosenDetailId,
      DetailSoalID: chosenDetailId,
      Pertanyaan: cur.Pertanyaan || text,
      PERTANYAAN: cur.PERTANYAAN || text,
      pertanyaan: cur.pertanyaan || text,
      TipeSoal: chosenTipe,
      TIPE: normalizeCanonicalQuestionType(chosenTipe),
      tipe: chosenTipe,
      Options: finalOpts,
      options: finalOpts,
      OptionsJSON: JSON.stringify(finalOpts),
      opsi: mergedOpsiObj,
      PilihanA: mergedOpsiObj.a,
      PilihanB: mergedOpsiObj.b,
      PilihanC: mergedOpsiObj.c,
      PilihanD: mergedOpsiObj.d,
      PilihanE: mergedOpsiObj.e,
      CorrectAnswer: chosenRawKey || '',
      KunciJawaban: chosenKeyStr,
      kunci: chosenKeyStr,
      PembahasanRasional: chosenPemb,
      pembahasan: chosenPemb,
      ContohJawaban: chosenContoh,
      contohJawabanIdeal: chosenContoh,
      Rubrik: chosenRubrik,
      rubrikPenilaian: chosenRubrik,
      GAMBAR_URL: chosenGambar,
      GambarIlustrasiUrl: chosenGambar,
      LinkGambar: chosenGambar
    };
    if (source === 'json' && !cur.CorrectAnswer && extractedKey) {
      existing.item.CorrectAnswer = extractedKey;
      existing.item.KunciJawaban = keyStr;
      existing.item.kunci = keyStr;
    }
  };

  rawA.forEach((q, idx) => ingest(q, idx, 'json'));
  rawB.forEach((q, idx) => ingest(q, idx, 'sheet'));

  return Array.from(mergedByKey.values())
    .sort((a, b) => a.orderNum - b.orderNum)
    .map((e, idx) => {
      const n = e.orderNum > 0 ? e.orderNum : idx + 1;
      return {
        ...e.item,
        id: n,
        NomorSoal: n
      };
    });
}
