import { getEndpointPlugin } from "@smithy/middleware-endpoint";
import { Command as $Command } from "@smithy/smithy-client";
import { commonParams } from "../endpoint/EndpointParameters";
import { UndoStudioChange$ } from "../schemas/schemas_0";
export { $Command };
export class UndoStudioChangeCommand extends $Command
    .classBuilder()
    .ep(commonParams)
    .m(function (Command, cs, config, o) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
})
    .s("ControlPlaneService", "UndoStudioChange", {})
    .n("ControlPlaneServiceClient", "UndoStudioChangeCommand")
    .sc(UndoStudioChange$)
    .build() {
}
