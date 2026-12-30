import assert from "node:assert/strict";
import test from "node:test";
import {
  ISLAND_ITEMS,
  awardActivity,
  buildLeaderboard,
  computeStreak,
  dailyFeaturedGame,
  defaultGamification,
  levelFromXp,
  treeStageFromXp,
  weekActivity,
} from "../lib/gamification";

test("levelFromXp and treeStageFromXp scale monotonically", () => {
  assert.equal(levelFromXp(0).level, 1);
  assert.equal(levelFromXp(150).level, 2);
  assert.equal(treeStageFromXp(0).stage, 1);
  assert.equal(treeStageFromXp(1200).stage, 8);
});

test("computeStreak counts consecutive active days", () => {
  const now = new Date(2026, 11, 20); // 2026-12-20
  assert.equal(computeStreak(["2026-12-18", "2026-12-19", "2026-12-20"], now), 3);
  assert.equal(computeStreak(["2026-12-17", "2026-12-19"], now), 1);
  assert.equal(computeStreak(["2026-12-15"], now), 0);
  const week = weekActivity(["2026-12-20"], now);
  assert.equal(week.length, 7);
  assert.equal(week[6], true);
  assert.equal(week[5], false);
});

test("awardActivity updates XP, completes daily mission once, and unlocks badges", () => {
  let state = defaultGamification("2026-12-20");
  state = awardActivity(state, { xp: 30, mission: "quiz_1", badge: "first_quiz", today: "2026-12-20" });
  // 30 base + 50 mission reward
  assert.equal(state.xp, 80);
  assert.deepEqual(state.missionClaimed, ["quiz_1"]);
  assert.ok(state.badges.includes("first_quiz"));

  // Completing quiz_1 again on the same day should not double-claim mission reward
  state = awardActivity(state, { xp: 30, mission: "quiz_1", today: "2026-12-20" });
  assert.equal(state.xp, 110);
  assert.deepEqual(state.missionClaimed, ["quiz_1"]);

  // High score tracking
  state = awardActivity(state, { highScore: { gameId: "math", score: 120 }, countGame: true, today: "2026-12-20" });
  assert.equal(state.highScores.math, 120);
  assert.equal(state.gamesPlayed, 1);
});

test("buildLeaderboard sorts descending and includes user", () => {
  const board = buildLeaderboard("Nael", 600);
  assert.equal(board.length, 7);
  assert.ok(board.some((e) => e.isUser && e.name === "Nael" && e.xp === 600));
  for (let i = 1; i < board.length; i++) {
    assert.ok(board[i - 1].xp >= board[i].xp);
  }
});

test("dailyFeaturedGame is deterministic and dailyBonusClaim doubles XP once per day", () => {
  assert.equal(dailyFeaturedGame("2026-12-20"), dailyFeaturedGame("2026-12-20"));
  assert.ok(ISLAND_ITEMS.length >= 5);

  let state = defaultGamification("2026-12-20");
  state = awardActivity(state, { xp: 40, dailyBonusClaim: true, today: "2026-12-20" });
  assert.equal(state.xp, 80);
  assert.equal(state.dailyGameDate, "2026-12-20");

  // Second claim on same day gives normal 1x XP
  state = awardActivity(state, { xp: 40, dailyBonusClaim: true, today: "2026-12-20" });
  assert.equal(state.xp, 120);
});
