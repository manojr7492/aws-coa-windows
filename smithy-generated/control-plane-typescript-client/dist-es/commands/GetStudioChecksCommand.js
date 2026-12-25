import { getEndpointPlugin } from "@smithy/middleware-endpoint";
import { Command as $Command } from "@smithy/smithy-client";
import { commonParams } from "../endpoint/EndpointParameters";
import { GetStudioChecks$ } from "../schemas/schemas_0";
export { $Command };
export class GetStudioChecksCommand extends $Command
    .classBuilder()
    .ep(commonParams)
    .m(function (Command, cs, config, o) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
})
    .s("ControlPlaneService", "GetStudioChecks", {})
    .n("ControlPlaneServiceClient", "GetStudioChecksCommand")
    .sc(GetStudioChecks$)
    .build() {
}
