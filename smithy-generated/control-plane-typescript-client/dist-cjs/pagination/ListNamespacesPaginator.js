"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.paginateListNamespaces = void 0;
const core_1 = require("@smithy/core");
const ListNamespacesCommand_1 = require("../commands/ListNamespacesCommand");
const ControlPlaneServiceClient_1 = require("../ControlPlaneServiceClient");
exports.paginateListNamespaces = (0, core_1.createPaginator)(ControlPlaneServiceClient_1.ControlPlaneServiceClient, ListNamespacesCommand_1.ListNamespacesCommand, "nextToken", "nextToken", "maxResults");
