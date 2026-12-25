"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.paginateListStudioHistory = void 0;
const core_1 = require("@smithy/core");
const ListStudioHistoryCommand_1 = require("../commands/ListStudioHistoryCommand");
const ControlPlaneServiceClient_1 = require("../ControlPlaneServiceClient");
exports.paginateListStudioHistory = (0, core_1.createPaginator)(ControlPlaneServiceClient_1.ControlPlaneServiceClient, ListStudioHistoryCommand_1.ListStudioHistoryCommand, "nextToken", "nextToken", "maxResults");
