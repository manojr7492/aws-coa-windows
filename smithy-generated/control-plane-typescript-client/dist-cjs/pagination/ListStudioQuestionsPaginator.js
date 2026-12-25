"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.paginateListStudioQuestions = void 0;
const core_1 = require("@smithy/core");
const ListStudioQuestionsCommand_1 = require("../commands/ListStudioQuestionsCommand");
const ControlPlaneServiceClient_1 = require("../ControlPlaneServiceClient");
exports.paginateListStudioQuestions = (0, core_1.createPaginator)(ControlPlaneServiceClient_1.ControlPlaneServiceClient, ListStudioQuestionsCommand_1.ListStudioQuestionsCommand, "nextToken", "nextToken", "maxResults");
