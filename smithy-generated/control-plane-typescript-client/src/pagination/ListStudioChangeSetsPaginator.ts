// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import {
  ListStudioChangeSetsCommand,
  ListStudioChangeSetsCommandInput,
  ListStudioChangeSetsCommandOutput,
} from "../commands/ListStudioChangeSetsCommand";
import { ControlPlaneServiceClient } from "../ControlPlaneServiceClient";
import type { ControlPlaneServicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListStudioChangeSets: (
  config: ControlPlaneServicePaginationConfiguration,
  input: ListStudioChangeSetsCommandInput,
  ...rest: any[]
) => Paginator<ListStudioChangeSetsCommandOutput> = createPaginator<
  ControlPlaneServicePaginationConfiguration,
  ListStudioChangeSetsCommandInput,
  ListStudioChangeSetsCommandOutput
>(ControlPlaneServiceClient, ListStudioChangeSetsCommand, "nextToken", "nextToken", "maxResults");
