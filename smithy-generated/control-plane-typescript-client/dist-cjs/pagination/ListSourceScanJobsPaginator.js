"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.paginateListSourceScanJobs = void 0;
const core_1 = require("@smithy/core");
const ListSourceScanJobsCommand_1 = require("../commands/ListSourceScanJobsCommand");
const ControlPlaneServiceClient_1 = require("../ControlPlaneServiceClient");
exports.paginateListSourceScanJobs = (0, core_1.createPaginator)(ControlPlaneServiceClient_1.ControlPlaneServiceClient, ListSourceScanJobsCommand_1.ListSourceScanJobsCommand, "nextToken", "nextToken", "maxResults");
