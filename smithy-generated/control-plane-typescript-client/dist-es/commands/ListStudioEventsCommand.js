import { getEndpointPlugin } from "@smithy/middleware-endpoint";
import { Command as $Command } from "@smithy/smithy-client";
import { commonParams } from "../endpoint/EndpointParameters";
import { ListStudioEvents$ } from "../schemas/schemas_0";
export { $Command };
export class ListStudioEventsCommand extends $Command
    .classBuilder()
    .ep(commonParams)
    .m(function (Command, cs, config, o) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
})
    .s("ControlPlaneService", "ListStudioEvents", {})
    .n("ControlPlaneServiceClient", "ListStudioEventsCommand")
    .sc(ListStudioEvents$)
    .build() {
}
