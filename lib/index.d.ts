type QueryParam = boolean | string | number | null | undefined;
type UrlOptions = {
  queryParams?: Record<string, QueryParam | QueryParam[]>;
  hash?: string;
  path?: string | null;
  appendPath?: string;
  returnAbsoluteUrl?: boolean;
};
declare const buildUrl: (inputUrl?: string | UrlOptions, options?: UrlOptions) => string;
type SlashBehavior = boolean | "preserve";
type JoinUrlPathOptions = {
  leading?: SlashBehavior;
  trailing?: SlashBehavior;
};
declare const joinUrlPath: (segments: readonly (string | number)[], { leading, trailing }?: JoinUrlPathOptions) => string;
export { buildUrl, joinUrlPath };