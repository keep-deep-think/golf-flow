/**
 * 成绩计算工具函数
 */

import type { HoleScore } from "@golfflow/shared-types";

/**
 * 计算总杆数
 */
export function calcTotalScore(holes: HoleScore[]): number {
  return holes.reduce((sum, h) => sum + h.score, 0);
}

/**
 * 计算总标准杆
 */
export function calcTotalPar(holes: HoleScore[]): number {
  return holes.reduce((sum, h) => sum + h.par, 0);
}

/**
 * 计算净杆（考虑差点）
 */
export function calcNetScore(totalScore: number, handicap: number): number {
  return totalScore - Math.round(handicap);
}

/**
 * 计算相对于标准杆的差值
 */
export function calcScoreDiff(totalScore: number, totalPar: number): number {
  return totalScore - totalPar;
}

/**
 * 格式化相对标准杆差值显示
 */
export function formatScoreDiff(diff: number): string {
  if (diff === 0) return "E";
  if (diff > 0) return `+${diff}`;
  return String(diff);
}

/**
 * 判断单洞成绩类型
 */
export function getHoleScoreType(
  score: number,
  par: number
): "eagle" | "birdie" | "par" | "bogey" | "double" | "other" {
  const diff = score - par;
  if (diff <= -2) return "eagle";
  if (diff === -1) return "birdie";
  if (diff === 0) return "par";
  if (diff === 1) return "bogey";
  if (diff === 2) return "double";
  return "other";
}
