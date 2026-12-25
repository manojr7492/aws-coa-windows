import { getEndpointPlugin } from "@smithy/middleware-endpoint";
import { Command as $Command } from "@smithy/smithy-client";
import { commonParams } from "../endpoint/EndpointParameters";
import { TranslateSPARQL$ } from "../schemas/schemas_0";
export { $Command };
export class TranslateSPARQLCommand extends $Command
    .classBuilder()
    .ep(commonParams)
    .m(function (Command, cs, config, o) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
})
    .s("DataLayerService", "TranslateSPARQL", {})
    .n("DataLayerServiceClient", "TranslateSPARQLCommand")
    .sc(TranslateSPARQL$)
    .build() {
}
