// Purpose: smoke test for the compiled shared contracts.
// Run via: npm --prefix packages/shared test
import assert from "node:assert/strict";
import {
  SUPPORTED_LANGUAGES,
  languageByCode,
  isLanguageCode,
  cefrOrdinal,
  nextIntervalDays,
  nextEase,
  clampEase,
  SRS_DEFAULTS,
  duelRoundPoints,
  duelWinner,
  promotedTier,
  relegatedTier,
  pronunciationBand,
  API_ROUTES,
  API_BASE_PATH,
} from "../dist/index.js";

// Language catalogue: exactly eight, unique codes, Arabic is RTL.
assert.equal(SUPPORTED_LANGUAGES.length, 8);
assert.equal(new Set(SUPPORTED_LANGUAGES.map((l) => l.code)).size, 8);
assert.equal(languageByCode("ar")?.direction, "rtl");
assert.equal(languageByCode("ja")?.script, "kana-kanji");
assert.equal(isLanguageCode("es"), true);
assert.equal(isLanguageCode("xx"), false);
assert.ok(cefrOrdinal("B1") > cefrOrdinal("A2"));

// SRS: lapse resets, then 1 day, 6 days, then ease growth with a cap.
assert.equal(nextIntervalDays(30, 5, 2.5, "again"), 0);
assert.equal(nextIntervalDays(0, 0, 2.5, "good"), 1);
assert.equal(nextIntervalDays(1, 1, 2.5, "good"), 6);
assert.ok(nextIntervalDays(6, 2, 2.5, "good") > 6);
assert.equal(nextIntervalDays(300, 9, 2.8, "easy"), SRS_DEFAULTS.maximumIntervalDays);
assert.equal(clampEase(9), SRS_DEFAULTS.maximumEase);
assert.equal(clampEase(0.5), SRS_DEFAULTS.minimumEase);
assert.ok(nextEase(2.5, "easy") > 2.5);
assert.ok(nextEase(2.5, "again") < 2.5);

// Duels: speed bonus decays, wrong answers score zero, draws have no winner.
assert.equal(duelRoundPoints(false, 100), 0);
assert.ok(duelRoundPoints(true, 0) > duelRoundPoints(true, 15000));
assert.equal(duelRoundPoints(true, 999999), 100);
const draw = { challengerId: "a", opponentId: "b", challengerScore: 500, opponentScore: 500 };
assert.equal(duelWinner(draw), undefined);
assert.equal(duelWinner({ ...draw, challengerScore: 600 }), "a");
assert.equal(promotedTier("champagne"), "champagne");
assert.equal(relegatedTier("bronze"), "bronze");
assert.equal(promotedTier("bronze"), "silver");

// Pronunciation bands and routes.
assert.equal(pronunciationBand(95), "native-like");
assert.equal(pronunciationBand(10), "needs-work");
assert.equal(API_BASE_PATH, "/api/v1");
assert.equal(API_ROUTES.course("es"), "/api/v1/courses/es");
assert.equal(API_ROUTES.duelAnswer("d1"), "/api/v1/duels/d1/answers");

console.log("verbalyx-shared smoke test: all assertions passed");
