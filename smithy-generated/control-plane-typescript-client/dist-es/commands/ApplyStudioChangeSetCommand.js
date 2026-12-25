import { getEndpointPlugin } from "@smithy/middleware-endpoint";
import { Command as $Command } from "@smithy/smithy-client";
import { commonParams } from "../endpoint/EndpointParameters";
import { ApplyStudioChangeSet$ } from "../schemas/schemas_0";
export { $Command };
export class ApplyStudioChangeSetCommand extends $Command
    .classBuilder()
    .ep(commonParams)
    .m(function (Command, cs, config, o) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
})
    .s("ControlPlaneService", "ApplyStudioChangeSet", {})
    .n("ControlPlaneServiceClient", "ApplyStudioChangeSetCommand")
    .sc(ApplyStudioChangeSet$)
    .build() {
}
