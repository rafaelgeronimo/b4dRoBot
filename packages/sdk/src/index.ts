export type {
  Approval,
  ApprovalFinalStatus,
  ApprovalStatus,
  Bot,
  KernelEventPayloads,
  KernelMethodParams,
  KernelMethodResults,
  RunEventPage,
  RunEventSummary,
} from "@b4drobot/protocol";
export {
  type B4dRoBotClient,
  type CallOptions,
  createB4dRoBotClient,
  createB4dRoBotClientFromPeer,
  type ProductPeer,
} from "./client.ts";
export type { RunEventStreamOptions } from "./run-event-stream.ts";
