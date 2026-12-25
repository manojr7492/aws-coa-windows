import { createPaginator } from "@smithy/core";
import { ListStudioChangeSetsCommand, } from "../commands/ListStudioChangeSetsCommand";
import { ControlPlaneServiceClient } from "../ControlPlaneServiceClient";
export const paginateListStudioChangeSets = createPaginator(ControlPlaneServiceClient, ListStudioChangeSetsCommand, "nextToken", "nextToken", "maxResults");
