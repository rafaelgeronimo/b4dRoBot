import { desktopBrowserEndpoint } from "@b4drobot/browser-contract";
import { desktopComputerUseEndpoint } from "@b4drobot/computer-use-contract";
import { desktopOfficeEndpoint } from "@b4drobot/office-contract";
import { remoteEndpointCapabilities } from "@b4drobot/remote-contract";
export const endpointCapabilityCatalog = [
  desktopComputerUseEndpoint,
  desktopBrowserEndpoint,
  desktopOfficeEndpoint,
  ...remoteEndpointCapabilities,
] as const;
