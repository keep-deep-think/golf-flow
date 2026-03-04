/**
 * 记分相关类型定义
 */

/** 球洞成绩 */
export interface HoleScore {
  hole: number;
  par: number;
  score: number;
  putts?: number;
}

/** 记分卡 */
export interface Scorecard {
  id: string;
  tournamentId?: string;
  playerId: string;
  playerName: string;
  courseId: string;
  courseName: string;
  date: string;
  holes: HoleScore[];
  totalScore: number;
  totalPar: number;
  netScore: number;
  signatureUrl?: string;
  signedAt?: string;
  recordedBy?: string;
  createdAt: string;
  updatedAt: string;
}

/** 录入成绩 DTO */
export interface RecordScoreDto {
  tournamentId?: string;
  playerId: string;
  holes: HoleScore[];
}

/** 确认成绩 DTO */
export interface ConfirmScoreDto {
  scorecardId: string;
  signatureUrl: string;
}

/** 排行榜项 */
export interface LeaderboardItem {
  rank: number;
  playerId: string;
  playerName: string;
  playerAvatar?: string;
  totalScore: number;
  netScore: number;
  thru: number;
  todayScore?: number;
}

/** 排行榜 */
export interface Leaderboard {
  tournamentId: string;
  tournamentName: string;
  lastUpdated: string;
  items: LeaderboardItem[];
}
