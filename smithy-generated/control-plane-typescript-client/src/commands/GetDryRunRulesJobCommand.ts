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
import type { GetDryRunRulesJobInput, GetDryRunRulesJobOutput } from "../models/models_0";
import { GetDryRunRulesJob$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
export { $Command };
/**
 * @public
 *
 * The input for {@link GetDryRunRulesJobCommand}.
 */
export interface GetDryRunRulesJobCommandInput extends GetDryRunRulesJobInput {}
/**
 * @public
 *
 * The output of {@link GetDryRunRulesJobCommand}.
 */
export interface GetDryRunRulesJobCommandOutput extends GetDryRunRulesJobOutput, __MetadataBearer {}

/**
 * Poll an async dry-run job. The dry-run is NON-DESTRUCTIVE — no Rule status
 * or published artifact is changed; `results` carries the per-Rule four-state
 * outcome (conforms | violations | not_evaluable | error) for the UI to render.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ControlPlaneServiceClient, GetDryRunRulesJobCommand } from "@coa/control-plane-client"; // ES Modules import
 * // const { ControlPlaneServiceClient, GetDryRunRulesJobCommand } = require("@coa/control-plane-client"); // CommonJS import
 * // import type { ControlPlaneServiceClientConfig } from "@coa/control-plane-client";
 * const config = {}; // type is ControlPlaneServiceClientConfig
 * const client = new ControlPlaneServiceClient(config);
 * const input = { // GetDryRunRulesJobInput
 *   namespaceId: "STRING_VALUE", // required
 *   jobId: "STRING_VALUE", // required
 * };
 * const command = new GetDryRunRulesJobCommand(input);
 * const response = await client.send(command);
 * // { // GetDryRunRulesJobOutput
 * //   jobId: "STRING_VALUE", // required
 * //   status: "STRING_VALUE", // required
 * //   error: "STRING_VALUE",
 * //   results: [ // DryRunRuleResultList
 * //     { // DryRunRuleResult
 * //       ruleId: "STRING_VALUE", // required
 * //       status: "STRING_VALUE", // required
 * //       violationCount: Number("int"),
 * //       sampleSize: Number("int"),
 * //       examples: [ // DryRunViolationExampleList
 * //         { // DryRunViolationExample
 * //           focusNode: "STRING_VALUE", // required
 * //           shapeUri: "STRING_VALUE",
 * //           message: "STRING_VALUE",
 * //         },
 * //       ],
 * //       reason: "STRING_VALUE",
 * //     },
 * //   ],
 * //   warnings: [ // RuleWarningList
 * //     "STRING_VALUE",
 * //   ],
 * // };
 *
 * ```
 *
 * @param GetDryRunRulesJobCommandInput - {@link GetDryRunRulesJobCommandInput}
 * @returns {@link GetDryRunRulesJobCommandOutput}
 * @see {@link GetDryRunRulesJobCommandInput} for command's `input` shape.
 * @see {@link GetDryRunRulesJobCommandOutput} for command's `response` shape.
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
 * @example Poll a completed dry-run job (one Rule flagged violations on the sample)
 * ```javascript
 * //
 * const input = {
 *   jobId: "a1b2c3d4-5e6f-4a7b-8c9d-0e1f2a3b4c5d",
 *   namespaceId: "8e1eaf86-6e9b-4cf4-91a7-285c74b485c0"
 * };
 * const command = new GetDryRunRulesJobCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   jobId: "a1b2c3d4-5e6f-4a7b-8c9d-0e1f2a3b4c5d",
 *   results: [
 *     {
 *       examples: [
 *         {
 *           focusNode: "https://example.org/coa/insurance#claim-00042",
 *           message: "Value 125000.0 exceeds sh:maxInclusive 100000.0",
 *           shapeUri: "https://example.org/coa/insurance#Claims-claims_claimAmount"
 *         }
 *       ],
 *       ruleId: "7c1d2e3f-4a5b-4c6d-8e9f-0a1b2c3d4e5f",
 *       sampleSize: 500,
 *       status: "violations",
 *       violationCount: 5
 *     }
 *   ],
 *   status: "completed"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetDryRunRulesJobCommand extends $Command
  .classBuilder<
    GetDryRunRulesJobCommandInput,
    GetDryRunRulesJobCommandOutput,
    ControlPlaneServiceClientResolvedConfig,
    ServiceInputTypes,
    ServiceOutputTypes
  >()
  .ep(commonParams)
  .m(function (this: any, Command: any, cs: any, config: ControlPlaneServiceClientResolvedConfig, o: any) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
  })
  .s("ControlPlaneService", "GetDryRunRulesJob", {})
  .n("ControlPlaneServiceClient", "GetDryRunRulesJobCommand")
  .sc(GetDryRunRulesJob$)
  .build() {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetDryRunRulesJobInput;
      output: GetDryRunRulesJobOutput;
    };
    sdk: {
      input: GetDryRunRulesJobCommandInput;
      output: GetDryRunRulesJobCommandOutput;
    };
  };
}
