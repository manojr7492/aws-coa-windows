"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.paginateListOntologies = void 0;
const core_1 = require("@smithy/core");
const ListOntologiesCommand_1 = require("../commands/ListOntologiesCommand");
const ControlPlaneServiceClient_1 = require("../ControlPlaneServiceClient");
exports.paginateListOntologies = (0, core_1.createPaginator)(ControlPlaneServiceClient_1.ControlPlaneServiceClient, ListOntologiesCommand_1.ListOntologiesCommand, "nextToken", "nextToken", "maxResults");
