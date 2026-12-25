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
import type { GetRuleInput, GetRuleOutput } from "../models/models_0";
import { GetRule$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
export { $Command };
/**
 * @public
 *
 * The input for {@link GetRuleCommand}.
 */
export interface GetRuleCommandInput extends GetRuleInput {}
/**
 * @public
 *
 * The output of {@link GetRuleCommand}.
 */
export interface GetRuleCommandOutput extends GetRuleOutput, __MetadataBearer {}

/**
 * Retrieve a single Rule by id.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ControlPlaneServiceClient, GetRuleCommand } from "@coa/control-plane-client"; // ES Modules import
 * // const { ControlPlaneServiceClient, GetRuleCommand } = require("@coa/control-plane-client"); // CommonJS import
 * // import type { ControlPlaneServiceClientConfig } from "@coa/control-plane-client";
 * const config = {}; // type is ControlPlaneServiceClientConfig
 * const client = new ControlPlaneServiceClient(config);
 * const input = { // GetRuleInput
 *   namespaceId: "STRING_VALUE", // required
 *   ruleId: "STRING_VALUE", // required
 * };
 * const command = new GetRuleCommand(input);
 * const response = await client.send(command);
 * // { // GetRuleOutput
 * //   rule: { // Rule
 * //     ruleId: "STRING_VALUE", // required
 * //     name: "STRING_VALUE", // required
 * //     kind: "value" || "cross_field", // required
 * //     source: "db_constraint" || "llm_inferred" || "user_added" || "imported", // required
 * //     status: "pending_review" || "active" || "disabled", // required
 * //     classUri: "STRING_VALUE",
 * //     property: "STRING_VALUE",
 * //     description: "STRING_VALUE",
 * //     spec: "DOCUMENT_VALUE",
 * //     turtle: "STRING_VALUE",
 * //     createdAt: "STRING_VALUE",
 * //     updatedAt: "STRING_VALUE",
 * //   },
 * // };
 *
 * ```
 *
 * @param GetRuleCommandInput - {@link GetRuleCommandInput}
 * @returns {@link GetRuleCommandOutput}
 * @see {@link GetRuleCommandInput} for command's `input` shape.
 * @see {@link GetRuleCommandOutput} for command's `response` shape.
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
 * @example Get a single Rule by id
 * ```javascript
 * //
 * const input = {
 *   namespaceId: "8e1eaf86-6e9b-4cf4-91a7-285c74b485c0",
 *   ruleId: "c1a2b3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d"
 * };
 * const command = new GetRuleCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   rule: {
 *     classUri: "https://ontology.example.com/claims/Claim",
 *     createdAt: "2026-10-24T18:00:00Z",
 *     description: "A claim's coverage must be active at filing time.",
 *     kind: "value",
 *     name: "Coverage must be active",
 *     property: "coverageActive",
 *     ruleId: "c1a2b3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
 *     source: "user_added",
 *     status: "active",
 *     updatedAt: "2026-10-24T18:00:00Z"
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetRuleCommand extends $Command
  .classBuilder<
    GetRuleCommandInput,
    GetRuleCommandOutput,
    ControlPlaneServiceClientResolvedConfig,
    ServiceInputTypes,
    ServiceOutputTypes
  >()
  .ep(commonParams)
  .m(function (this: any, Command: any, cs: any, config: ControlPlaneServiceClientResolvedConfig, o: any) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
  })
  .s("ControlPlaneService", "GetRule", {})
  .n("ControlPlaneServiceClient", "GetRuleCommand")
  .sc(GetRule$)
  .build() {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetRuleInput;
      output: GetRuleOutput;
    };
    sdk: {
      input: GetRuleCommandInput;
      output: GetRuleCommandOutput;
    };
  };
}
