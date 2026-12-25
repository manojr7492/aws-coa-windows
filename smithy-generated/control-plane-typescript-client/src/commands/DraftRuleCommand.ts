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
import type { DraftRuleInput, DraftRuleOutput } from "../models/models_0";
import { DraftRule$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
export { $Command };
/**
 * @public
 *
 * The input for {@link DraftRuleCommand}.
 */
export interface DraftRuleCommandInput extends DraftRuleInput {}
/**
 * @public
 *
 * The output of {@link DraftRuleCommand}.
 */
export interface DraftRuleCommandOutput extends DraftRuleOutput, __MetadataBearer {}

/**
 * Draft a Rule from a single plain-language sentence. Runs the NL→rule
 * generator (Bedrock) and returns a DRAFT: the generated SHACL Turtle plus a
 * spec and non-fatal warnings. Persists NOTHING — the caller drops the Turtle
 * into the editable field and then calls CreateRule to save it. The drafting
 * model defaults server-side (BEDROCK_RULE_MODEL_ID); callers do not pick it.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ControlPlaneServiceClient, DraftRuleCommand } from "@coa/control-plane-client"; // ES Modules import
 * // const { ControlPlaneServiceClient, DraftRuleCommand } = require("@coa/control-plane-client"); // CommonJS import
 * // import type { ControlPlaneServiceClientConfig } from "@coa/control-plane-client";
 * const config = {}; // type is ControlPlaneServiceClientConfig
 * const client = new ControlPlaneServiceClient(config);
 * const input = { // DraftRuleInput
 *   namespaceId: "STRING_VALUE", // required
 *   description: "STRING_VALUE", // required
 *   classUri: "STRING_VALUE",
 *   property: "STRING_VALUE",
 * };
 * const command = new DraftRuleCommand(input);
 * const response = await client.send(command);
 * // { // DraftRuleOutput
 * //   turtle: "STRING_VALUE",
 * //   spec: "DOCUMENT_VALUE",
 * //   enforceable: true || false,
 * //   modelId: "STRING_VALUE",
 * //   warnings: [ // RuleWarningList
 * //     "STRING_VALUE",
 * //   ],
 * // };
 *
 * ```
 *
 * @param DraftRuleCommandInput - {@link DraftRuleCommandInput}
 * @returns {@link DraftRuleCommandOutput}
 * @see {@link DraftRuleCommandInput} for command's `input` shape.
 * @see {@link DraftRuleCommandOutput} for command's `response` shape.
 * @see {@link ControlPlaneServiceClientResolvedConfig | config} for ControlPlaneServiceClient's `config` shape.
 *
 * @throws {@link ValidationError} (client fault)
 *  Standard error structure. The metric operations, and any operation whose error body carries `code`, answer with
 * `X-Amzn-ErrorType` naming the shape, which a restJson1 client reads before a body `code` member: the client raises
 * the modelled type, and `code` stays the reason.
 *
 * @throws {@link NotFoundError} (client fault)
 *  Returned with HTTP 404 when the requested resource does not exist.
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
 * @example Draft a Rule from a single plain-language sentence
 * ```javascript
 * //
 * const input = {
 *   classUri: "https://ontology.example.com/claims/Claim",
 *   description: "the resolved date must be on or after the filed date",
 *   namespaceId: "8e1eaf86-6e9b-4cf4-91a7-285c74b485c0",
 *   property: "https://ontology.example.com/claims/resolvedDate"
 * };
 * const command = new DraftRuleCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   enforceable: true,
 *   modelId: "us.anthropic.claude-opus-5-5",
 *   turtle: "@prefix sh: <http://www.w3.org/ns/shacl#> .
 * # generated SHACL shape",
 *   warnings:   []
 * }
 * *\/
 * ```
 *
 * @public
 */
export class DraftRuleCommand extends $Command
  .classBuilder<
    DraftRuleCommandInput,
    DraftRuleCommandOutput,
    ControlPlaneServiceClientResolvedConfig,
    ServiceInputTypes,
    ServiceOutputTypes
  >()
  .ep(commonParams)
  .m(function (this: any, Command: any, cs: any, config: ControlPlaneServiceClientResolvedConfig, o: any) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
  })
  .s("ControlPlaneService", "DraftRule", {})
  .n("ControlPlaneServiceClient", "DraftRuleCommand")
  .sc(DraftRule$)
  .build() {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DraftRuleInput;
      output: DraftRuleOutput;
    };
    sdk: {
      input: DraftRuleCommandInput;
      output: DraftRuleCommandOutput;
    };
  };
}
