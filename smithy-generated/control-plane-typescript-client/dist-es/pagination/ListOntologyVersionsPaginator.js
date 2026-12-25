import { createPaginator } from "@smithy/core";
import { ListOntologyVersionsCommand, } from "../commands/ListOntologyVersionsCommand";
import { ControlPlaneServiceClient } from "../ControlPlaneServiceClient";
export const paginateListOntologyVersions = createPaginator(ControlPlaneServiceClient, ListOntologyVersionsCommand, "nextToken", "nextToken", "maxResults");
