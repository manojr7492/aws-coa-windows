"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.paginateListPrincipalGrants = void 0;
const core_1 = require("@smithy/core");
const ListPrincipalGrantsCommand_1 = require("../commands/ListPrincipalGrantsCommand");
const ControlPlaneServiceClient_1 = require("../ControlPlaneServiceClient");
exports.paginateListPrincipalGrants = (0, core_1.createPaginator)(ControlPlaneServiceClient_1.ControlPlaneServiceClient, ListPrincipalGrantsCommand_1.ListPrincipalGrantsCommand, "nextToken", "nextToken", "maxResults");
