import type { Paginator } from "@smithy/types";
import { ListStudioChangeSetsCommandInput, ListStudioChangeSetsCommandOutput } from "../commands/ListStudioChangeSetsCommand";
import type { ControlPlaneServicePaginationConfiguration } from "./Interfaces";
/**
 * @public
 */
export declare const paginateListStudioChangeSets: (config: ControlPlaneServicePaginationConfiguration, input: ListStudioChangeSetsCommandInput, ...rest: any[]) => Paginator<ListStudioChangeSetsCommandOutput>;
