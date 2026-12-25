"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.paginateListSourceTables = void 0;
const core_1 = require("@smithy/core");
const ListSourceTablesCommand_1 = require("../commands/ListSourceTablesCommand");
const ControlPlaneServiceClient_1 = require("../ControlPlaneServiceClient");
exports.paginateListSourceTables = (0, core_1.createPaginator)(ControlPlaneServiceClient_1.ControlPlaneServiceClient, ListSourceTablesCommand_1.ListSourceTablesCommand, "nextToken", "nextToken", "maxResults");
