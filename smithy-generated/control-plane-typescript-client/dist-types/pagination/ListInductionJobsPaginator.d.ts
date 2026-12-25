import type { Paginator } from "@smithy/types";
import { ListInductionJobsCommandInput, ListInductionJobsCommandOutput } from "../commands/ListInductionJobsCommand";
import type { ControlPlaneServicePaginationConfiguration } from "./Interfaces";
/**
 * @public
 */
export declare const paginateListInductionJobs: (config: ControlPlaneServicePaginationConfiguration, input: ListInductionJobsCommandInput, ...rest: any[]) => Paginator<ListInductionJobsCommandOutput>;
