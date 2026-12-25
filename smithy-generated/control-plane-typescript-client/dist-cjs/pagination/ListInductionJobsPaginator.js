"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.paginateListInductionJobs = void 0;
const core_1 = require("@smithy/core");
const ListInductionJobsCommand_1 = require("../commands/ListInductionJobsCommand");
const ControlPlaneServiceClient_1 = require("../ControlPlaneServiceClient");
exports.paginateListInductionJobs = (0, core_1.createPaginator)(ControlPlaneServiceClient_1.ControlPlaneServiceClient, ListInductionJobsCommand_1.ListInductionJobsCommand, "nextToken", "nextToken", "maxResults");
