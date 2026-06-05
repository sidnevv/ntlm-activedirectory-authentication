export interface IADUser {
  sAMAccountName: string;
  displayName: string;
  mail?: string;
  department?: string;
  title?: string;
  userAccountControl?: string;
}
