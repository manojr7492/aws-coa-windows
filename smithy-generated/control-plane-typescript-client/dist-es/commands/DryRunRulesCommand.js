import { getEndpointPlugin } from "@smithy/middleware-endpoint";
import { Command as $Command } from "@smithy/smithy-client";
import { commonParams } from "../endpoint/EndpointParameters";
import { DryRunRules$ } from "../schemas/schemas_0";
export { $Command };
export class DryRunRulesCommand extends $Command
    .classBuilder()
    .ep(commonParams)
    .m(function (Command, cs, config, o) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
})
    .s("ControlPlaneService", "DryRunRules", {})
    .n("ControlPlaneServiceClient", "DryRunRulesCommand")
    .sc(DryRunRules$)
    .build() {
}
