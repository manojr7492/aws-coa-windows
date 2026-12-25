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
import type { CreateRuleInput, CreateRuleOutput } from "../models/models_0";
import { CreateRule$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
export { $Command };
/**
 * @public
 *
 * The input for {@link CreateRuleCommand}.
 */
export interface CreateRuleCommandInput extends CreateRuleInput {}
/**
 * @public
 *
 * The output of {@link CreateRuleCommand}.
 */
export interface CreateRuleCommandOutput extends CreateRuleOutput, __MetadataBearer {}

/**
 * Create a Rule in a namespace's standalone Rules store. INFERRED/IMPORTED
 * sources are rejected here (they are produced by inference/import, not created
 * directly); a manual create is USER_ADDED and defaults to ACTIVE.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ControlPlaneServiceClient, CreateRuleCommand } from "@coa/control-plane-client"; // ES Modules import
 * // const { ControlPlaneServiceClient, CreateRuleCommand } = require("@coa/control-plane-client"); // CommonJS import
 * // import type { ControlPlaneServiceClientConfig } from "@coa/control-plane-client";
 * const config = {}; // type is ControlPlaneServiceClientConfig
 * const client = new ControlPlaneServiceClient(config);
 * const input = { // CreateRuleInput
 *   namespaceId: "STRING_VALUE", // required
 *   name: "STRING_VALUE", // required
 *   kind: "value" || "cross_field", // required
 *   classUri: "STRING_VALUE",
 *   property: "STRING_VALUE",
 *   description: "STRING_VALUE",
 *   spec: "DOCUMENT_VALUE",
 *   turtle: "STRING_VALUE",
 *   status: "pending_review" || "active" || "disabled",
 *   clientToken: "STRING_VALUE",
 * };
 * const command = new CreateRuleCommand(input);
 * const response = await client.send(command);
 * // { // CreateRuleOutput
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
 * //   warnings: [ // RuleWarningList
 * //     "STRING_VALUE",
 * //   ],
 * // };
 *
 * ```
 *
 * @param CreateRuleCommandInput - {@link CreateRuleCommandInput}
 * @returns {@link CreateRuleCommandOutput}
 * @see {@link CreateRuleCommandInput} for command's `input` shape.
 * @see {@link CreateRuleCommandOutput} for command's `response` shape.
 * @see {@link ControlPlaneServiceClientResolvedConfig | config} for ControlPlaneServiceClient's `config` shape.
 *
 * @throws {@link ValidationError} (client fault)
 *  Standard error structure. The metric operations, and any operation whose error body carries `code`, answer with
 * `X-Amzn-ErrorType` naming the shape, which a restJson1 client reads before a body `code` member: the client raises
 * the modelled type, and `code` stays the reason.
 *
 * @throws {@link ConflictError} (client fault)
 *  Returned with HTTP 409 when a request conflicts with the current state of the resource, such as a duplicate.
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
 * @example Create a manual value Rule on Claim.coverageActive
 * ```javascript
 * //
 * const input = {
 *   classUri: "https://ontology.example.com/claims/Claim",
 *   description: "A claim's coverage must be active at filing time.",
 *   kind: "value",
 *   name: "Coverage must be active",
 *   namespaceId: "8e1eaf86-6e9b-4cf4-91a7-285c74b485c0",
 *   property: "coverageActive"
 * };
 * const command = new CreateRuleCommand(input);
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
export class CreateRuleCommand extends $Command
  .classBuilder<
    CreateRuleCommandInput,
    CreateRuleCommandOutput,
    ControlPlaneServiceClientResolvedConfig,
    ServiceInputTypes,
    ServiceOutputTypes
  >()
  .ep(commonParams)
  .m(function (this: any, Command: any, cs: any, config: ControlPlaneServiceClientResolvedConfig, o: any) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
  })
  .s("ControlPlaneService", "CreateRule", {})
  .n("ControlPlaneServiceClient", "CreateRuleCommand")
  .sc(CreateRule$)
  .build() {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateRuleInput;
      output: CreateRuleOutput;
    };
    sdk: {
      input: CreateRuleCommandInput;
      output: CreateRuleCommandOutput;
    };
  };
}
