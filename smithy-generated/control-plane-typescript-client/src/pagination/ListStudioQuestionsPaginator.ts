// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import {
  ListStudioQuestionsCommand,
  ListStudioQuestionsCommandInput,
  ListStudioQuestionsCommandOutput,
} from "../commands/ListStudioQuestionsCommand";
import { ControlPlaneServiceClient } from "../ControlPlaneServiceClient";
import type { ControlPlaneServicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListStudioQuestions: (
  config: ControlPlaneServicePaginationConfiguration,
  input: ListStudioQuestionsCommandInput,
  ...rest: any[]
) => Paginator<ListStudioQuestionsCommandOutput> = createPaginator<
  ControlPlaneServicePaginationConfiguration,
  ListStudioQuestionsCommandInput,
  ListStudioQuestionsCommandOutput
>(ControlPlaneServiceClient, ListStudioQuestionsCommand, "nextToken", "nextToken", "maxResults");
