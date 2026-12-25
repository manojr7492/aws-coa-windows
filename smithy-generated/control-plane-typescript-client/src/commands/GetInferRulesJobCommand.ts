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
import type { GetInferRulesJobInput, GetInferRulesJobOutput } from "../models/models_0";
import { GetInferRulesJob$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
export { $Command };
/**
 * @public
 *
 * The input for {@link GetInferRulesJobCommand}.
 */
export interface GetInferRulesJobCommandInput extends GetInferRulesJobInput {}
/**
 * @public
 *
 * The output of {@link GetInferRulesJobCommand}.
 */
export interface GetInferRulesJobCommandOutput extends GetInferRulesJobOutput, __MetadataBearer {}

/**
 * Poll an async Rule-inference job. On completion, the inferred Rules have
 * already been written to the store as PENDING_REVIEW; `inferredCount` reports
 * how many.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ControlPlaneServiceClient, GetInferRulesJobCommand } from "@coa/control-plane-client"; // ES Modules import
 * // const { ControlPlaneServiceClient, GetInferRulesJobCommand } = require("@coa/control-plane-client"); // CommonJS import
 * // import type { ControlPlaneServiceClientConfig } from "@coa/control-plane-client";
 * const config = {}; // type is ControlPlaneServiceClientConfig
 * const client = new ControlPlaneServiceClient(config);
 * const input = { // GetInferRulesJobInput
 *   namespaceId: "STRING_VALUE", // required
 *   jobId: "STRING_VALUE", // required
 * };
 * const command = new GetInferRulesJobCommand(input);
 * const response = await client.send(command);
 * // { // GetInferRulesJobOutput
 * //   jobId: "STRING_VALUE", // required
 * //   status: "STRING_VALUE", // required
 * //   error: "STRING_VALUE",
 * //   errors: [ // RuleWarningList
 * //     "STRING_VALUE",
 * //   ],
 * //   inferredCount: Number("int"),
 * //   processed: Number("int"),
 * //   total: Number("int"),
 * //   warnings: [
 * //     "STRING_VALUE",
 * //   ],
 * // };
 *
 * ```
 *
 * @param GetInferRulesJobCommandInput - {@link GetInferRulesJobCommandInput}
 * @returns {@link GetInferRulesJobCommandOutput}
 * @see {@link GetInferRulesJobCommandInput} for command's `input` shape.
 * @see {@link GetInferRulesJobCommandOutput} for command's `response` shape.
 * @see {@link ControlPlaneServiceClientResolvedConfig | config} for ControlPlaneServiceClient's `config` shape.
 *
 * @throws {@link NotFoundError} (client fault)
 *  Returned with HTTP 404 when the requested resource does not exist.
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
 * @throws {@link ServiceUnavailableError} (server fault)
 *  Returned with HTTP 503 when the service, or a required dependency (including
 * one it needs to handle the request safely), is temporarily unavailable. For
 * example, a create that
 * carries a `clientToken` fails closed with this error when the retry-safety
 * store cannot be reached, rather than risk running the create twice. Retry
 * the request (with the same `clientToken`) after a backoff.
 *
 * @throws {@link ControlPlaneServiceServiceException}
 * <p>Base exception class for all service exceptions from ControlPlaneService service.</p>
 *
 *
 * @example Poll a completed Rule-inference job
 * ```javascript
 * //
 * const input = {
 *   jobId: "3f8a1c2d-9b4e-4a6f-8c1d-2e5f7a9b0c3d",
 *   namespaceId: "8e1eaf86-6e9b-4cf4-91a7-285c74b485c0"
 * };
 * const command = new GetInferRulesJobCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   inferredCount: 4,
 *   jobId: "3f8a1c2d-9b4e-4a6f-8c1d-2e5f7a9b0c3d",
 *   status: "completed"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetInferRulesJobCommand extends $Command
  .classBuilder<
    GetInferRulesJobCommandInput,
    GetInferRulesJobCommandOutput,
    ControlPlaneServiceClientResolvedConfig,
    ServiceInputTypes,
    ServiceOutputTypes
  >()
  .ep(commonParams)
  .m(function (this: any, Command: any, cs: any, config: ControlPlaneServiceClientResolvedConfig, o: any) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
  })
  .s("ControlPlaneService", "GetInferRulesJob", {})
  .n("ControlPlaneServiceClient", "GetInferRulesJobCommand")
  .sc(GetInferRulesJob$)
  .build() {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetInferRulesJobInput;
      output: GetInferRulesJobOutput;
    };
    sdk: {
      input: GetInferRulesJobCommandInput;
      output: GetInferRulesJobCommandOutput;
    };
  };
}
