export interface UserModel {
  id: number;
  pin? : number;
  name: string;
  role?: string;
  designation: string;
  email : string;
  phoneNumber : string;
  avatarUrl?: string;
}
