import { getEndpointPlugin } from "@smithy/middleware-endpoint";
import { Command as $Command } from "@smithy/smithy-client";
import { commonParams } from "../endpoint/EndpointParameters";
import { PublishRules$ } from "../schemas/schemas_0";
export { $Command };
export class PublishRulesCommand extends $Command
    .classBuilder()
    .ep(commonParams)
    .m(function (Command, cs, config, o) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
})
    .s("ControlPlaneService", "PublishRules", {})
    .n("ControlPlaneServiceClient", "PublishRulesCommand")
    .sc(PublishRules$)
    .build() {
}
