import { createPaginator } from "@smithy/core";
import { ListInductionJobsCommand, } from "../commands/ListInductionJobsCommand";
import { ControlPlaneServiceClient } from "../ControlPlaneServiceClient";
export const paginateListInductionJobs = createPaginator(ControlPlaneServiceClient, ListInductionJobsCommand, "nextToken", "nextToken", "maxResults");
