export interface UserInfo {
  samaccountname: string;
  displayName: string;
  email?: string;
  department?: string;
  title?: string;
  groups: string[];
  roles: string[];
}
