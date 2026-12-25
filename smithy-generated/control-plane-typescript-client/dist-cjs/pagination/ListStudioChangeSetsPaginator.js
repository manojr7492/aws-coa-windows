"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.paginateListStudioChangeSets = void 0;
const core_1 = require("@smithy/core");
const ListStudioChangeSetsCommand_1 = require("../commands/ListStudioChangeSetsCommand");
const ControlPlaneServiceClient_1 = require("../ControlPlaneServiceClient");
exports.paginateListStudioChangeSets = (0, core_1.createPaginator)(ControlPlaneServiceClient_1.ControlPlaneServiceClient, ListStudioChangeSetsCommand_1.ListStudioChangeSetsCommand, "nextToken", "nextToken", "maxResults");
