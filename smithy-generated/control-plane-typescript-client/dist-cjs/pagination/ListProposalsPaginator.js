"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.paginateListProposals = void 0;
const core_1 = require("@smithy/core");
const ListProposalsCommand_1 = require("../commands/ListProposalsCommand");
const ControlPlaneServiceClient_1 = require("../ControlPlaneServiceClient");
exports.paginateListProposals = (0, core_1.createPaginator)(ControlPlaneServiceClient_1.ControlPlaneServiceClient, ListProposalsCommand_1.ListProposalsCommand, "nextToken", "nextToken", "maxResults");
