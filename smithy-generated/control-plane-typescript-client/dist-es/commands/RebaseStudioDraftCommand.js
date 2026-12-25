import { getEndpointPlugin } from "@smithy/middleware-endpoint";
import { Command as $Command } from "@smithy/smithy-client";
import { commonParams } from "../endpoint/EndpointParameters";
import { RebaseStudioDraft$ } from "../schemas/schemas_0";
export { $Command };
export class RebaseStudioDraftCommand extends $Command
    .classBuilder()
    .ep(commonParams)
    .m(function (Command, cs, config, o) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
})
    .s("ControlPlaneService", "RebaseStudioDraft", {})
    .n("ControlPlaneServiceClient", "RebaseStudioDraftCommand")
    .sc(RebaseStudioDraft$)
    .build() {
}
