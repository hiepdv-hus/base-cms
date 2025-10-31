// Re-export types and enums for concise imports

// Domain types
export type {
  AccountSearchParams,
  AccountResponse,
  ICreateAccount,
  IUpdateAccount,
  IAccount,
  ICreateAccountResponse,
  IAccountDetail,
} from './account';

// Auth types
export type { LoginRequest, UserProfile, UserData } from './auth';

// API/common types
export type {
  ApiResponse,
  UserLogin,
  CriteriaReport,
  ResponsePagination,
} from './api';
export type { PagedResult, SearchRequest } from './common';

// Enums (value exports)
// Tránh re-export enums dưới dạng value để không xung đột với verbatimModuleSyntax.
// Khi cần dùng enum runtime, import trực tiếp từ '@/types/enum'

