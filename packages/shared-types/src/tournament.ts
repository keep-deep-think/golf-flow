/**
 * 赛事相关类型定义
 */

/** 赛事状态 */
export type TournamentStatus =
  | "draft"
  | "published"
  | "ongoing"
  | "completed"
  | "cancelled";

/** 赛事信息 */
export interface Tournament {
  id: string;
  name: string;
  description?: string;
  courseId: string;
  courseName: string;
  startDate: string;
  endDate: string;
  maxPlayers: number;
  currentPlayers: number;
  entryFee: number;
  status: TournamentStatus;
  coverImage?: string;
  createdAt: string;
  updatedAt: string;
}

/** 创建赛事 DTO */
export interface CreateTournamentDto {
  name: string;
  description?: string;
  courseId: string;
  startDate: string;
  endDate: string;
  maxPlayers: number;
  entryFee: number;
  coverImage?: string;
}

/** 赛事报名信息 */
export interface TournamentRegistration {
  id: string;
  tournamentId: string;
  playerId: string;
  playerName: string;
  status: "pending" | "confirmed" | "cancelled";
  paidAt?: string;
  createdAt: string;
}

/** 赛事分组 */
export interface TournamentGroup {
  id: string;
  tournamentId: string;
  name: string;
  teeTime: string;
  players: string[];
}
