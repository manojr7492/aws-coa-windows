"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DataLayerService = void 0;
const smithy_client_1 = require("@smithy/smithy-client");
const DescribeSchemaCommand_1 = require("./commands/DescribeSchemaCommand");
const GraphTraverseCommand_1 = require("./commands/GraphTraverseCommand");
const KBSearchCommand_1 = require("./commands/KBSearchCommand");
const QueryCommand_1 = require("./commands/QueryCommand");
const RunSparqlQueryCommand_1 = require("./commands/RunSparqlQueryCommand");
const TranslateSPARQLCommand_1 = require("./commands/TranslateSPARQLCommand");
const DataLayerServiceClient_1 = require("./DataLayerServiceClient");
const commands = {
    DescribeSchemaCommand: DescribeSchemaCommand_1.DescribeSchemaCommand,
    GraphTraverseCommand: GraphTraverseCommand_1.GraphTraverseCommand,
    KBSearchCommand: KBSearchCommand_1.KBSearchCommand,
    QueryCommand: QueryCommand_1.QueryCommand,
    RunSparqlQueryCommand: RunSparqlQueryCommand_1.RunSparqlQueryCommand,
    TranslateSPARQLCommand: TranslateSPARQLCommand_1.TranslateSPARQLCommand,
};
class DataLayerService extends DataLayerServiceClient_1.DataLayerServiceClient {
}
exports.DataLayerService = DataLayerService;
(0, smithy_client_1.createAggregatedClient)(commands, DataLayerService);
