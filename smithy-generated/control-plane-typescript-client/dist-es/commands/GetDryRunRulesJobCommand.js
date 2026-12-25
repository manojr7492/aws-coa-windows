import { getEndpointPlugin } from "@smithy/middleware-endpoint";
import { Command as $Command } from "@smithy/smithy-client";
import { commonParams } from "../endpoint/EndpointParameters";
import { GetDryRunRulesJob$ } from "../schemas/schemas_0";
export { $Command };
export class GetDryRunRulesJobCommand extends $Command
    .classBuilder()
    .ep(commonParams)
    .m(function (Command, cs, config, o) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
})
    .s("ControlPlaneService", "GetDryRunRulesJob", {})
    .n("ControlPlaneServiceClient", "GetDryRunRulesJobCommand")
    .sc(GetDryRunRulesJob$)
    .build() {
}
