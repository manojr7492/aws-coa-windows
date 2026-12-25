import { getEndpointPlugin } from "@smithy/middleware-endpoint";
import { Command as $Command } from "@smithy/smithy-client";
import { commonParams } from "../endpoint/EndpointParameters";
import { DraftRule$ } from "../schemas/schemas_0";
export { $Command };
export class DraftRuleCommand extends $Command
    .classBuilder()
    .ep(commonParams)
    .m(function (Command, cs, config, o) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
})
    .s("ControlPlaneService", "DraftRule", {})
    .n("ControlPlaneServiceClient", "DraftRuleCommand")
    .sc(DraftRule$)
    .build() {
}
