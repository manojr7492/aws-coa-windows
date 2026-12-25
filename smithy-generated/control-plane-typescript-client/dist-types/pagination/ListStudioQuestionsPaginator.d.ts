import type { Paginator } from "@smithy/types";
import { ListStudioQuestionsCommandInput, ListStudioQuestionsCommandOutput } from "../commands/ListStudioQuestionsCommand";
import type { ControlPlaneServicePaginationConfiguration } from "./Interfaces";
/**
 * @public
 */
export declare const paginateListStudioQuestions: (config: ControlPlaneServicePaginationConfiguration, input: ListStudioQuestionsCommandInput, ...rest: any[]) => Paginator<ListStudioQuestionsCommandOutput>;
