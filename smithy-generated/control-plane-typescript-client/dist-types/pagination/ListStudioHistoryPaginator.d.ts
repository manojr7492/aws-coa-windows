import type { Paginator } from "@smithy/types";
import { ListStudioHistoryCommandInput, ListStudioHistoryCommandOutput } from "../commands/ListStudioHistoryCommand";
import type { ControlPlaneServicePaginationConfiguration } from "./Interfaces";
/**
 * @public
 */
export declare const paginateListStudioHistory: (config: ControlPlaneServicePaginationConfiguration, input: ListStudioHistoryCommandInput, ...rest: any[]) => Paginator<ListStudioHistoryCommandOutput>;
