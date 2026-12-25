"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.paginateListSources = void 0;
const core_1 = require("@smithy/core");
const ListSourcesCommand_1 = require("../commands/ListSourcesCommand");
const ControlPlaneServiceClient_1 = require("../ControlPlaneServiceClient");
exports.paginateListSources = (0, core_1.createPaginator)(ControlPlaneServiceClient_1.ControlPlaneServiceClient, ListSourcesCommand_1.ListSourcesCommand, "nextToken", "nextToken", "maxResults");
