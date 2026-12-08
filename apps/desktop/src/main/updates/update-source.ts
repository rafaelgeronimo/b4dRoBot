/**
 * Where installed builds look for newer versions: HTTPS folders holding electron-builder's
 * latest*.yml. None. This copy was detached from the original project, whose feed would replace
 * it with their build.
 */
export interface UpdateFeeds {
  stable: string;
  rc: string;
}

export const UPDATE_FEEDS = undefined as UpdateFeeds | undefined;
