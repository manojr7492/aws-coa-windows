"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RunStudioQueryCommand = exports.$Command = void 0;
const middleware_endpoint_1 = require("@smithy/middleware-endpoint");
const smithy_client_1 = require("@smithy/smithy-client");
Object.defineProperty(exports, "$Command", { enumerable: true, get: function () { return smithy_client_1.Command; } });
const EndpointParameters_1 = require("../endpoint/EndpointParameters");
const schemas_0_1 = require("../schemas/schemas_0");
class RunStudioQueryCommand extends smithy_client_1.Command
    .classBuilder()
    .ep(EndpointParameters_1.commonParams)
    .m(function (Command, cs, config, o) {
    return [(0, middleware_endpoint_1.getEndpointPlugin)(config, Command.getEndpointParameterInstructions())];
})
    .s("ControlPlaneService", "RunStudioQuery", {})
    .n("ControlPlaneServiceClient", "RunStudioQueryCommand")
    .sc(schemas_0_1.RunStudioQuery$)
    .build() {
}
exports.RunStudioQueryCommand = RunStudioQueryCommand;
