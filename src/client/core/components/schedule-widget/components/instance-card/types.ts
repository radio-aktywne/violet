import type { ORPCOutputs } from "../../../../../../common/orpc/types/inferred";

export type InstanceCardInput = {
  instance: ORPCOutputs["core"]["listInstances"]["instances"][number];
  now: number;
};
