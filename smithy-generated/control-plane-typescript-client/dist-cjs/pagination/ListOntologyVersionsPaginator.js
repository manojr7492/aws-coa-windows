"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.paginateListOntologyVersions = void 0;
const core_1 = require("@smithy/core");
const ListOntologyVersionsCommand_1 = require("../commands/ListOntologyVersionsCommand");
const ControlPlaneServiceClient_1 = require("../ControlPlaneServiceClient");
exports.paginateListOntologyVersions = (0, core_1.createPaginator)(ControlPlaneServiceClient_1.ControlPlaneServiceClient, ListOntologyVersionsCommand_1.ListOntologyVersionsCommand, "nextToken", "nextToken", "maxResults");
