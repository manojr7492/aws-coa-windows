"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.paginateListMetrics = void 0;
const core_1 = require("@smithy/core");
const ListMetricsCommand_1 = require("../commands/ListMetricsCommand");
const ControlPlaneServiceClient_1 = require("../ControlPlaneServiceClient");
exports.paginateListMetrics = (0, core_1.createPaginator)(ControlPlaneServiceClient_1.ControlPlaneServiceClient, ListMetricsCommand_1.ListMetricsCommand, "nextToken", "nextToken", "maxResults");
