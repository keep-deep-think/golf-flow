/**
 * 支付相关类型定义
 */

/** 支付状态 */
export type PaymentStatus = "pending" | "paid" | "refunded" | "failed";

/** 支付类型 */
export type PaymentType = "entry_fee" | "green_fee" | "tip" | "other";

/** 支付记录 */
export interface Payment {
  id: string;
  orderId: string;
  userId: string;
  type: PaymentType;
  amount: number;
  status: PaymentStatus;
  channel: "wechat" | "alipay";
  transactionId?: string;
  paidAt?: string;
  createdAt: string;
}

/** 创建支付 DTO */
export interface CreatePaymentDto {
  orderId: string;
  type: PaymentType;
  amount: number;
  channel: "wechat" | "alipay";
}

/** 球童钱包 */
export interface CaddieWallet {
  caddieId: string;
  balance: number;
  totalEarnings: number;
  totalWithdrawn: number;
}

/** 收入明细 */
export interface IncomeRecord {
  id: string;
  caddieId: string;
  type: "service_fee" | "tip";
  amount: number;
  fromPlayerId: string;
  fromPlayerName: string;
  tournamentId?: string;
  createdAt: string;
}

/** 提现申请 */
export interface WithdrawRequest {
  id: string;
  caddieId: string;
  amount: number;
  status: "pending" | "approved" | "rejected" | "completed";
  createdAt: string;
  processedAt?: string;
}
