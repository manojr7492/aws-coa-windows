"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.paginateListNamespaceGrants = void 0;
const core_1 = require("@smithy/core");
const ListNamespaceGrantsCommand_1 = require("../commands/ListNamespaceGrantsCommand");
const ControlPlaneServiceClient_1 = require("../ControlPlaneServiceClient");
exports.paginateListNamespaceGrants = (0, core_1.createPaginator)(ControlPlaneServiceClient_1.ControlPlaneServiceClient, ListNamespaceGrantsCommand_1.ListNamespaceGrantsCommand, "nextToken", "nextToken", "maxResults");
