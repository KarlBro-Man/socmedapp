import { User } from "../database/models/User";

export class AccountDetailsDTO {
  provider?: string;
  accessToken?: string;
  refreshToken?: string;
  expiresAt?: string;
  scope?: string;
  accountIdentifier?: string;
  name?: string;
  email?: string;

  constructor(
    provider,
    accessToken,
    expiresAt,
    scope,
    accountIdentifier,
    name,
    email
  ) {
    this.provider = provider;
    this.accessToken = accessToken;
    this.expiresAt = expiresAt;
    this.scope = scope;
    this.accountIdentifier = accountIdentifier;
    this.name = name;
    this.email = email;
  }
}
