"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.paginateListPlatformGrants = void 0;
const core_1 = require("@smithy/core");
const ListPlatformGrantsCommand_1 = require("../commands/ListPlatformGrantsCommand");
const ControlPlaneServiceClient_1 = require("../ControlPlaneServiceClient");
exports.paginateListPlatformGrants = (0, core_1.createPaginator)(ControlPlaneServiceClient_1.ControlPlaneServiceClient, ListPlatformGrantsCommand_1.ListPlatformGrantsCommand, "nextToken", "nextToken", "maxResults");
