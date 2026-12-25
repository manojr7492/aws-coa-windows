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
import type { GetRuleTurtleInput, GetRuleTurtleOutput } from "../models/models_0";
import { GetRuleTurtle$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
export { $Command };
/**
 * @public
 *
 * The input for {@link GetRuleTurtleCommand}.
 */
export interface GetRuleTurtleCommandInput extends GetRuleTurtleInput {}
/**
 * @public
 *
 * The output of {@link GetRuleTurtleCommand}.
 */
export interface GetRuleTurtleCommandOutput extends GetRuleTurtleOutput, __MetadataBearer {}

/**
 * Compile a single Rule to its SHACL (Turtle) fragment, on demand. Used to
 * show an EDITABLE SHACL view of a spec-based Rule (e.g. an LLM_INFERRED one)
 * that has no materialized `turtle` yet — the Turtle is normally only produced
 * at publish. Returns the Rule's stored turtle verbatim when it already has
 * one; otherwise compiles its spec with the same compilers publish uses, so
 * the Turtle shown is exactly what would be enforced. Persists NOTHING.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ControlPlaneServiceClient, GetRuleTurtleCommand } from "@coa/control-plane-client"; // ES Modules import
 * // const { ControlPlaneServiceClient, GetRuleTurtleCommand } = require("@coa/control-plane-client"); // CommonJS import
 * // import type { ControlPlaneServiceClientConfig } from "@coa/control-plane-client";
 * const config = {}; // type is ControlPlaneServiceClientConfig
 * const client = new ControlPlaneServiceClient(config);
 * const input = { // GetRuleTurtleInput
 *   namespaceId: "STRING_VALUE", // required
 *   ruleId: "STRING_VALUE", // required
 * };
 * const command = new GetRuleTurtleCommand(input);
 * const response = await client.send(command);
 * // { // GetRuleTurtleOutput
 * //   turtle: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param GetRuleTurtleCommandInput - {@link GetRuleTurtleCommandInput}
 * @returns {@link GetRuleTurtleCommandOutput}
 * @see {@link GetRuleTurtleCommandInput} for command's `input` shape.
 * @see {@link GetRuleTurtleCommandOutput} for command's `response` shape.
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
 * @example Compile an inferred Rule to editable SHACL Turtle
 * ```javascript
 * //
 * const input = {
 *   namespaceId: "8e1eaf86-6e9b-4cf4-91a7-285c74b485c0",
 *   ruleId: "d2b3c4e5-f6a7-4b8c-9d0e-1f2a3b4c5d6e"
 * };
 * const command = new GetRuleTurtleCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   turtle: "@prefix sh: <http://www.w3.org/ns/shacl#> .
 * @prefix ex: <https://ontology.example.com/claims/> .
 * ex:ClaimShape a sh:NodeShape ;
 *   sh:targetClass ex:Claim ;
 *   sh:property [ sh:path ex:coverageAmount ; sh:minExclusive 0 ] ."
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetRuleTurtleCommand extends $Command
  .classBuilder<
    GetRuleTurtleCommandInput,
    GetRuleTurtleCommandOutput,
    ControlPlaneServiceClientResolvedConfig,
    ServiceInputTypes,
    ServiceOutputTypes
  >()
  .ep(commonParams)
  .m(function (this: any, Command: any, cs: any, config: ControlPlaneServiceClientResolvedConfig, o: any) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
  })
  .s("ControlPlaneService", "GetRuleTurtle", {})
  .n("ControlPlaneServiceClient", "GetRuleTurtleCommand")
  .sc(GetRuleTurtle$)
  .build() {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetRuleTurtleInput;
      output: GetRuleTurtleOutput;
    };
    sdk: {
      input: GetRuleTurtleCommandInput;
      output: GetRuleTurtleCommandOutput;
    };
  };
}
