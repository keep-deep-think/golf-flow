/**
 * 预订相关类型定义
 */

/** 预订状态 */
export type BookingStatus =
  | "pending"
  | "confirmed"
  | "checked_in"
  | "completed"
  | "cancelled";

/** T-Time 时段 */
export interface TeeTime {
  id: string;
  courseId: string;
  date: string;
  time: string;
  maxPlayers: number;
  availableSlots: number;
  price: number;
}

/** 预订信息 */
export interface Booking {
  id: string;
  teeTimeId: string;
  playerId: string;
  playerName: string;
  playerPhone: string;
  players: number;
  totalPrice: number;
  status: BookingStatus;
  qrCode?: string;
  checkedInAt?: string;
  createdAt: string;
  updatedAt: string;
}

/** 创建预订 DTO */
export interface CreateBookingDto {
  teeTimeId: string;
  players: number;
}

/** 预订详情（含球场信息） */
export interface BookingDetail extends Booking {
  courseName: string;
  courseAddress: string;
  teeTime: TeeTime;
}
