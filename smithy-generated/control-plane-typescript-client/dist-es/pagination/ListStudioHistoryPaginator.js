import { createPaginator } from "@smithy/core";
import { ListStudioHistoryCommand, } from "../commands/ListStudioHistoryCommand";
import { ControlPlaneServiceClient } from "../ControlPlaneServiceClient";
export const paginateListStudioHistory = createPaginator(ControlPlaneServiceClient, ListStudioHistoryCommand, "nextToken", "nextToken", "maxResults");
