import { createPaginator } from "@smithy/core";
import { ListStudioQuestionsCommand, } from "../commands/ListStudioQuestionsCommand";
import { ControlPlaneServiceClient } from "../ControlPlaneServiceClient";
export const paginateListStudioQuestions = createPaginator(ControlPlaneServiceClient, ListStudioQuestionsCommand, "nextToken", "nextToken", "maxResults");
