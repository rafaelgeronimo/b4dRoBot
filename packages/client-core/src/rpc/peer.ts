import type { Events, Methods, Peer } from "@b4drobot/protocol";

export type ClientPeer = Peer<typeof Methods, typeof Events>;
