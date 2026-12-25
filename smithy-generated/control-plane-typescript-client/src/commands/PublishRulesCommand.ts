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
import type { PublishRulesInput, PublishRulesOutput } from "../models/models_1";
import { PublishRules$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
export { $Command };
/**
 * @public
 *
 * The input for {@link PublishRulesCommand}.
 */
export interface PublishRulesCommandInput extends PublishRulesInput {}
/**
 * @public
 *
 * The output of {@link PublishRulesCommand}.
 */
export interface PublishRulesCommandOutput extends PublishRulesOutput, __MetadataBearer {}

/**
 * Compile + publish the namespace's ACTIVE Rules to the two SHACL artifacts
 * (constraints_shacl.ttl / rules_shacl.ttl) in latest/. Decoupled from proposal
 * accept — this is the standalone publish path for Governance → Rules.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ControlPlaneServiceClient, PublishRulesCommand } from "@coa/control-plane-client"; // ES Modules import
 * // const { ControlPlaneServiceClient, PublishRulesCommand } = require("@coa/control-plane-client"); // CommonJS import
 * // import type { ControlPlaneServiceClientConfig } from "@coa/control-plane-client";
 * const config = {}; // type is ControlPlaneServiceClientConfig
 * const client = new ControlPlaneServiceClient(config);
 * const input = { // PublishRulesInput
 *   namespaceId: "STRING_VALUE", // required
 *   confirmEmpty: true || false,
 *   clientToken: "STRING_VALUE",
 * };
 * const command = new PublishRulesCommand(input);
 * const response = await client.send(command);
 * // { // PublishRulesOutput
 * //   constraintsPublished: Number("int"), // required
 * //   rulesPublished: Number("int"), // required
 * //   warnings: [ // RuleWarningList
 * //     "STRING_VALUE",
 * //   ],
 * // };
 *
 * ```
 *
 * @param PublishRulesCommandInput - {@link PublishRulesCommandInput}
 * @returns {@link PublishRulesCommandOutput}
 * @see {@link PublishRulesCommandInput} for command's `input` shape.
 * @see {@link PublishRulesCommandOutput} for command's `response` shape.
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
 * @throws {@link InternalServerError} (server fault)
 *  Returned with HTTP 500 when the service fails unexpectedly. The message is a
 * fixed, generic description; the underlying cause is logged, never returned.
 *
 * @throws {@link ControlPlaneServiceServiceException}
 * <p>Base exception class for all service exceptions from ControlPlaneService service.</p>
 *
 *
 * @example Publish the namespace's active Rules to SHACL artifacts
 * ```javascript
 * //
 * const input = {
 *   namespaceId: "8e1eaf86-6e9b-4cf4-91a7-285c74b485c0"
 * };
 * const command = new PublishRulesCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   constraintsPublished: 5,
 *   rulesPublished: 2
 * }
 * *\/
 * ```
 *
 * @public
 */
export class PublishRulesCommand extends $Command
  .classBuilder<
    PublishRulesCommandInput,
    PublishRulesCommandOutput,
    ControlPlaneServiceClientResolvedConfig,
    ServiceInputTypes,
    ServiceOutputTypes
  >()
  .ep(commonParams)
  .m(function (this: any, Command: any, cs: any, config: ControlPlaneServiceClientResolvedConfig, o: any) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
  })
  .s("ControlPlaneService", "PublishRules", {})
  .n("ControlPlaneServiceClient", "PublishRulesCommand")
  .sc(PublishRules$)
  .build() {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: PublishRulesInput;
      output: PublishRulesOutput;
    };
    sdk: {
      input: PublishRulesCommandInput;
      output: PublishRulesCommandOutput;
    };
  };
}
