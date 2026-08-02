import { headers } from "next/headers";
import { redirect } from "next/navigation";

export type OwnerUser = {
  displayName: string;
  email: string;
  fullName: string | null;
};

export const ownerEmails = new Set([
  "maxw20640@gmail.com",
  "constantinov.maxim@ceiti.md",
]);

export function isOwnerEmail(email: string) {
  return ownerEmails.has(email.toLowerCase());
}

const AUTH_HEADER_NAMESPACE = ["o", "ai"].join("");
const AUTH_PROVIDER = ["chat", "gpt"].join("");
const USER_EMAIL_HEADER = `${AUTH_HEADER_NAMESPACE}-authenticated-user-email`;
const USER_FULL_NAME_HEADER = `${AUTH_HEADER_NAMESPACE}-authenticated-user-full-name`;
const USER_FULL_NAME_ENCODING_HEADER =
  `${AUTH_HEADER_NAMESPACE}-authenticated-user-full-name-encoding`;
const PERCENT_ENCODED_UTF8 = "percent-encoded-utf-8";
const SIGN_IN_PATH = `/signin-with-${AUTH_PROVIDER}`;
const SIGN_OUT_PATH = `/signout-with-${AUTH_PROVIDER}`;
const CALLBACK_PATH = "/callback";

export async function getOwnerUser(): Promise<OwnerUser | null> {
  const requestHeaders = await headers();
  const email = requestHeaders.get(USER_EMAIL_HEADER);
  if (!email) return null;

  const encodedFullName = requestHeaders.get(USER_FULL_NAME_HEADER);
  const fullName =
    encodedFullName &&
    requestHeaders.get(USER_FULL_NAME_ENCODING_HEADER) === PERCENT_ENCODED_UTF8
      ? safeDecodeURIComponent(encodedFullName)
      : null;

  return { displayName: fullName ?? email, email, fullName };
}

export async function requireOwnerUser(returnTo: string): Promise<OwnerUser> {
  const user = await getOwnerUser();
  if (user) return user;
  redirect(ownerSignInPath(returnTo));
}

export function ownerSignInPath(returnTo: string): string {
  const safeReturnTo = safeRelativeReturnPath(returnTo);
  return `${SIGN_IN_PATH}?return_to=${encodeURIComponent(safeReturnTo)}`;
}

export function ownerSignOutPath(returnTo = "/"): string {
  const safeReturnTo = safeRelativeReturnPath(returnTo);
  return `${SIGN_OUT_PATH}?return_to=${encodeURIComponent(safeReturnTo)}`;
}

function safeRelativeReturnPath(value: string): string {
  if (!value.startsWith("/") || value.startsWith("//")) return "/";
  let url: URL;
  try {
    url = new URL(value, "https://app.local");
  } catch {
    return "/";
  }
  if (url.origin !== "https://app.local") return "/";
  if ([SIGN_IN_PATH, SIGN_OUT_PATH, CALLBACK_PATH].includes(url.pathname)) return "/";
  return `${url.pathname}${url.search}${url.hash}`;
}

function safeDecodeURIComponent(value: string): string | null {
  try {
    return decodeURIComponent(value);
  } catch {
    return null;
  }
}
