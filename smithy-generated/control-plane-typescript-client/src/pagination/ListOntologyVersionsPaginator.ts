// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import {
  ListOntologyVersionsCommand,
  ListOntologyVersionsCommandInput,
  ListOntologyVersionsCommandOutput,
} from "../commands/ListOntologyVersionsCommand";
import { ControlPlaneServiceClient } from "../ControlPlaneServiceClient";
import type { ControlPlaneServicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListOntologyVersions: (
  config: ControlPlaneServicePaginationConfiguration,
  input: ListOntologyVersionsCommandInput,
  ...rest: any[]
) => Paginator<ListOntologyVersionsCommandOutput> = createPaginator<
  ControlPlaneServicePaginationConfiguration,
  ListOntologyVersionsCommandInput,
  ListOntologyVersionsCommandOutput
>(ControlPlaneServiceClient, ListOntologyVersionsCommand, "nextToken", "nextToken", "maxResults");
