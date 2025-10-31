export type LoginRequest = {
  username: string;
  password: string;
};

export type UserProfile = {
  username: string;
  role: string;
};

export type UserData = {
  sub: string;
  info?: import('./account').IAccountDetail;
};