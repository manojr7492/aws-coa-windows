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
import type { InferRulesInput, InferRulesOutput } from "../models/models_1";
import { InferRules$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
export { $Command };
/**
 * @public
 *
 * The input for {@link InferRulesCommand}.
 */
export interface InferRulesCommandInput extends InferRulesInput {}
/**
 * @public
 *
 * The output of {@link InferRulesCommand}.
 */
export interface InferRulesCommandOutput extends InferRulesOutput, __MetadataBearer {}

/**
 * Infer Rules from the namespace's accepted ontology (not a proposal). Runs
 * the LLM asynchronously; returns 202 + a job handle. Inferred Rules land in
 * the store as LLM_INFERRED / PENDING_REVIEW for human review.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ControlPlaneServiceClient, InferRulesCommand } from "@coa/control-plane-client"; // ES Modules import
 * // const { ControlPlaneServiceClient, InferRulesCommand } = require("@coa/control-plane-client"); // CommonJS import
 * // import type { ControlPlaneServiceClientConfig } from "@coa/control-plane-client";
 * const config = {}; // type is ControlPlaneServiceClientConfig
 * const client = new ControlPlaneServiceClient(config);
 * const input = { // InferRulesInput
 *   namespaceId: "STRING_VALUE", // required
 *   clientToken: "STRING_VALUE",
 * };
 * const command = new InferRulesCommand(input);
 * const response = await client.send(command);
 * // { // InferRulesOutput
 * //   jobId: "STRING_VALUE", // required
 * //   status: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param InferRulesCommandInput - {@link InferRulesCommandInput}
 * @returns {@link InferRulesCommandOutput}
 * @see {@link InferRulesCommandInput} for command's `input` shape.
 * @see {@link InferRulesCommandOutput} for command's `response` shape.
 * @see {@link ControlPlaneServiceClientResolvedConfig | config} for ControlPlaneServiceClient's `config` shape.
 *
 * @throws {@link NotFoundError} (client fault)
 *  Returned with HTTP 404 when the requested resource does not exist.
 *
 * @throws {@link ConflictError} (client fault)
 *  Returned with HTTP 409 when a request conflicts with the current state of the resource, such as a duplicate.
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
 * @example Start inference of Rules from the namespace ontology
 * ```javascript
 * //
 * const input = {
 *   namespaceId: "8e1eaf86-6e9b-4cf4-91a7-285c74b485c0"
 * };
 * const command = new InferRulesCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   jobId: "3f8a1c2d-9b4e-4a6f-8c1d-2e5f7a9b0c3d",
 *   status: "pending"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class InferRulesCommand extends $Command
  .classBuilder<
    InferRulesCommandInput,
    InferRulesCommandOutput,
    ControlPlaneServiceClientResolvedConfig,
    ServiceInputTypes,
    ServiceOutputTypes
  >()
  .ep(commonParams)
  .m(function (this: any, Command: any, cs: any, config: ControlPlaneServiceClientResolvedConfig, o: any) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
  })
  .s("ControlPlaneService", "InferRules", {})
  .n("ControlPlaneServiceClient", "InferRulesCommand")
  .sc(InferRules$)
  .build() {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: InferRulesInput;
      output: InferRulesOutput;
    };
    sdk: {
      input: InferRulesCommandInput;
      output: InferRulesCommandOutput;
    };
  };
}
