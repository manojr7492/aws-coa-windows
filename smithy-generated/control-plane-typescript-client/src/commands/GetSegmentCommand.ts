// smithy-typescript generated code
import { getEndpointPlugin } from "@smithy/middleware-endpoint";
import { Command as $Command } from "@smithy/smithy-client";
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import type {
  ControlPlaneServiceClientResolvedConfig,
  ServiceInputTypes,
  ServiceOutputTypes,
} from "../ControlPlaneServiceClient";
import { commonParams } from "../endpoint/EndpointParameters";
import type { GetSegmentInput, GetSegmentOutput } from "../models/models_0";
import { GetSegment$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
export { $Command };
/**
 * @public
 *
 * The input for {@link GetSegmentCommand}.
 */
export interface GetSegmentCommandInput extends GetSegmentInput {}
/**
 * @public
 *
 * The output of {@link GetSegmentCommand}.
 */
export interface GetSegmentCommandOutput extends GetSegmentOutput, __MetadataBearer {}

/**
 * Describe one governed segment by id.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ControlPlaneServiceClient, GetSegmentCommand } from "@coa/control-plane-client"; // ES Modules import
 * // const { ControlPlaneServiceClient, GetSegmentCommand } = require("@coa/control-plane-client"); // CommonJS import
 * // import type { ControlPlaneServiceClientConfig } from "@coa/control-plane-client";
 * const config = {}; // type is ControlPlaneServiceClientConfig
 * const client = new ControlPlaneServiceClient(config);
 * const input = { // GetSegmentInput
 *   namespaceId: "STRING_VALUE", // required
 *   segmentId: "STRING_VALUE", // required
 * };
 * const command = new GetSegmentCommand(input);
 * const response = await client.send(command);
 * // { // GetSegmentOutput
 * //   segment: { // SegmentDescription
 * //     segmentId: "STRING_VALUE", // required
 * //     name: "STRING_VALUE", // required
 * //     revision: Number("int"), // required
 * //     entity: "STRING_VALUE",
 * //     parameters: [ // SegmentParameterList // required
 * //       { // SegmentParameter
 * //         name: "STRING_VALUE", // required
 * //         type: "number" || "enum" || "entity", // required
 * //         minimum: "STRING_VALUE",
 * //         maximum: "STRING_VALUE",
 * //         default: "STRING_VALUE",
 * //         allowedValues: [ // SegmentAllowedValueList
 * //           "STRING_VALUE",
 * //         ],
 * //         entityClass: "STRING_VALUE",
 * //         operator: ">" || ">=" || "<" || "<=" || "=",
 * //         operatorOverride: true || false,
 * //         valueSynonyms: { // SegmentValueSynonymMap
 * //           "<keys>": "STRING_VALUE",
 * //         },
 * //       },
 * //     ],
 * //     presets: [ // SegmentPresetList // required
 * //       { // SegmentPreset
 * //         name: "STRING_VALUE", // required
 * //         values: { // SegmentPresetValueMap // required
 * //           "<keys>": "STRING_VALUE",
 * //         },
 * //       },
 * //     ],
 * //     absence: "no_row_or_edge",
 * //     description: "STRING_VALUE",
 * //     matching: { // SegmentMatching
 * //       triggers: [ // SegmentPhraseList
 * //         "STRING_VALUE",
 * //       ],
 * //       synonyms: [
 * //         "STRING_VALUE",
 * //       ],
 * //     },
 * //   },
 * // };
 *
 * ```
 *
 * @param GetSegmentCommandInput - {@link GetSegmentCommandInput}
 * @returns {@link GetSegmentCommandOutput}
 * @see {@link GetSegmentCommandInput} for command's `input` shape.
 * @see {@link GetSegmentCommandOutput} for command's `response` shape.
 * @see {@link ControlPlaneServiceClientResolvedConfig | config} for ControlPlaneServiceClient's `config` shape.
 *
 * @throws {@link NotFoundError} (client fault)
 *  Returned with HTTP 404 when the requested resource does not exist.
 *
 * @throws {@link AccessDeniedError} (client fault)
 *  Returned with HTTP 403 when the caller lacks permission to perform the requested operation.
 *
 * @throws {@link ServiceUnavailableError} (server fault)
 *  Returned with HTTP 503 when the service, or a required dependency (including
 * one it needs to handle the request safely), is temporarily unavailable. For
 * example, a create that
 * carries a `clientToken` fails closed with this error when the retry-safety
 * store cannot be reached, rather than risk running the create twice. Retry
 * the request (with the same `clientToken`) after a backoff.
 *
 * @throws {@link ValidationError} (client fault)
 *  Standard error structure. The metric operations, and any operation whose error body carries `code`, answer with
 * `X-Amzn-ErrorType` naming the shape, which a restJson1 client reads before a body `code` member: the client raises
 * the modelled type, and `code` stays the reason.
 *
 * @throws {@link InternalServerError} (server fault)
 *  Returned with HTTP 500 when the service fails unexpectedly. The message is a
 * fixed, generic description; the underlying cause is logged, never returned.
 *
 * @throws {@link ControlPlaneServiceServiceException}
 * <p>Base exception class for all service exceptions from ControlPlaneService service.</p>
 *
 *
 * @example Describe one segment
 * ```javascript
 * //
 * const input = {
 *   namespaceId: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
 *   segmentId: "01HZY8K3M4N5P6Q7R8S9T0V1W4"
 * };
 * const command = new GetSegmentCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   segment: {
 *     entity: "customer",
 *     name: "real",
 *     parameters:     [],
 *     presets:     [],
 *     revision: 2,
 *     segmentId: "01HZY8K3M4N5P6Q7R8S9T0V1W4"
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetSegmentCommand extends $Command
  .classBuilder<
    GetSegmentCommandInput,
    GetSegmentCommandOutput,
    ControlPlaneServiceClientResolvedConfig,
    ServiceInputTypes,
    ServiceOutputTypes
  >()
  .ep(commonParams)
  .m(function (this: any, Command: any, cs: any, config: ControlPlaneServiceClientResolvedConfig, o: any) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
  })
  .s("ControlPlaneService", "GetSegment", {})
  .n("ControlPlaneServiceClient", "GetSegmentCommand")
  .sc(GetSegment$)
  .build() {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetSegmentInput;
      output: GetSegmentOutput;
    };
    sdk: {
      input: GetSegmentCommandInput;
      output: GetSegmentCommandOutput;
    };
  };
}
