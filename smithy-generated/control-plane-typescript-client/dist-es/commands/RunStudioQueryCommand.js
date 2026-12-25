import { getEndpointPlugin } from "@smithy/middleware-endpoint";
import { Command as $Command } from "@smithy/smithy-client";
import { commonParams } from "../endpoint/EndpointParameters";
import { RunStudioQuery$ } from "../schemas/schemas_0";
export { $Command };
export class RunStudioQueryCommand extends $Command
    .classBuilder()
    .ep(commonParams)
    .m(function (Command, cs, config, o) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
})
    .s("ControlPlaneService", "RunStudioQuery", {})
    .n("ControlPlaneServiceClient", "RunStudioQueryCommand")
    .sc(RunStudioQuery$)
    .build() {
}
