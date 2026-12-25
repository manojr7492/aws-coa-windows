import { getEndpointPlugin } from "@smithy/middleware-endpoint";
import { Command as $Command } from "@smithy/smithy-client";
import { commonParams } from "../endpoint/EndpointParameters";
import { ImportMetrics$ } from "../schemas/schemas_0";
export { $Command };
export class ImportMetricsCommand extends $Command
    .classBuilder()
    .ep(commonParams)
    .m(function (Command, cs, config, o) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
})
    .s("ControlPlaneService", "ImportMetrics", {})
    .n("ControlPlaneServiceClient", "ImportMetricsCommand")
    .sc(ImportMetrics$)
    .build() {
}
