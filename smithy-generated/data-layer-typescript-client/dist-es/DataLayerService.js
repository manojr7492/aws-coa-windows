import { createAggregatedClient } from "@smithy/smithy-client";
import { DescribeSchemaCommand, } from "./commands/DescribeSchemaCommand";
import { GraphTraverseCommand, } from "./commands/GraphTraverseCommand";
import { KBSearchCommand } from "./commands/KBSearchCommand";
import { QueryCommand } from "./commands/QueryCommand";
import { RunSparqlQueryCommand, } from "./commands/RunSparqlQueryCommand";
import { TranslateSPARQLCommand, } from "./commands/TranslateSPARQLCommand";
import { DataLayerServiceClient } from "./DataLayerServiceClient";
const commands = {
    DescribeSchemaCommand,
    GraphTraverseCommand,
    KBSearchCommand,
    QueryCommand,
    RunSparqlQueryCommand,
    TranslateSPARQLCommand,
};
export class DataLayerService extends DataLayerServiceClient {
}
createAggregatedClient(commands, DataLayerService);
