import type { Paginator } from "@smithy/types";
import { ListOntologyVersionsCommandInput, ListOntologyVersionsCommandOutput } from "../commands/ListOntologyVersionsCommand";
import type { ControlPlaneServicePaginationConfiguration } from "./Interfaces";
/**
 * @public
 */
export declare const paginateListOntologyVersions: (config: ControlPlaneServicePaginationConfiguration, input: ListOntologyVersionsCommandInput, ...rest: any[]) => Paginator<ListOntologyVersionsCommandOutput>;
