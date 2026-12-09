import {
  KernelEvents,
  KernelMethods,
  type Params,
  type Payload,
  type Result,
} from "@b4drobot/protocol-base";
import { ImageArtifactMethods } from "./index.ts";

export * from "@b4drobot/protocol-base";
export * from "./index.ts";
export const Methods: typeof KernelMethods & typeof ImageArtifactMethods = {
  ...KernelMethods,
  ...ImageArtifactMethods,
};
export const Events = KernelEvents;
export type MethodParams = { [K in keyof typeof Methods]: Params<typeof Methods, K> };
export type MethodResults = { [K in keyof typeof Methods]: Result<typeof Methods, K> };
export type EventPayloads = { [K in keyof typeof Events]: Payload<typeof Events, K> };
