export function isAcceptancePath(pathname: string) {
  return /^\/acceptance(?:\d{4}|\/\d{4})?\/?$/.test(pathname);
}
