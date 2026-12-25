// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import {
  ListStudioHistoryCommand,
  ListStudioHistoryCommandInput,
  ListStudioHistoryCommandOutput,
} from "../commands/ListStudioHistoryCommand";
import { ControlPlaneServiceClient } from "../ControlPlaneServiceClient";
import type { ControlPlaneServicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListStudioHistory: (
  config: ControlPlaneServicePaginationConfiguration,
  input: ListStudioHistoryCommandInput,
  ...rest: any[]
) => Paginator<ListStudioHistoryCommandOutput> = createPaginator<
  ControlPlaneServicePaginationConfiguration,
  ListStudioHistoryCommandInput,
  ListStudioHistoryCommandOutput
>(ControlPlaneServiceClient, ListStudioHistoryCommand, "nextToken", "nextToken", "maxResults");
