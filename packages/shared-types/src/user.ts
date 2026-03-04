/**
 * 用户相关类型定义
 */

/** 用户角色 */
export type UserRole = "player" | "caddie" | "merchant" | "admin";

/** 用户基础信息 */
export interface User {
  id: string;
  phone: string;
  nickname: string;
  avatar?: string;
  role: UserRole;
  createdAt: string;
  updatedAt: string;
}

/** 球员信息 */
export interface Player extends User {
  role: "player";
  handicap?: number;
  bestScore?: number;
  totalRounds: number;
}

/** 球童信息 */
export interface Caddie extends User {
  role: "caddie";
  courseId: string;
  certificateUrl?: string;
  rating: number;
  status: "pending" | "approved" | "rejected";
}

/** 商户信息 */
export interface Merchant {
  id: string;
  name: string;
  type: "course" | "event";
  contactPhone: string;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
}

/** 登录请求 */
export interface LoginDto {
  phone: string;
  code: string;
}

/** 登录响应 */
export interface LoginResponse {
  token: string;
  user: User;
}
