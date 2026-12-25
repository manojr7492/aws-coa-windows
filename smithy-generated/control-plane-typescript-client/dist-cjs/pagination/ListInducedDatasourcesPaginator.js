"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.paginateListInducedDatasources = void 0;
const core_1 = require("@smithy/core");
const ListInducedDatasourcesCommand_1 = require("../commands/ListInducedDatasourcesCommand");
const ControlPlaneServiceClient_1 = require("../ControlPlaneServiceClient");
exports.paginateListInducedDatasources = (0, core_1.createPaginator)(ControlPlaneServiceClient_1.ControlPlaneServiceClient, ListInducedDatasourcesCommand_1.ListInducedDatasourcesCommand, "nextToken", "nextToken", "maxResults");
