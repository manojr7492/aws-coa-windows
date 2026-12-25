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
import type { UpdateRuleInput, UpdateRuleOutput } from "../models/models_1";
import { UpdateRule$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
export { $Command };
/**
 * @public
 *
 * The input for {@link UpdateRuleCommand}.
 */
export interface UpdateRuleCommandInput extends UpdateRuleInput {}
/**
 * @public
 *
 * The output of {@link UpdateRuleCommand}.
 */
export interface UpdateRuleCommandOutput extends UpdateRuleOutput, __MetadataBearer {}

/**
 * Update a Rule (name/description/spec/turtle/status). Reviewing an
 * INFERRED/IMPORTED Rule = setting status to ACTIVE (enable) or DISABLED.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ControlPlaneServiceClient, UpdateRuleCommand } from "@coa/control-plane-client"; // ES Modules import
 * // const { ControlPlaneServiceClient, UpdateRuleCommand } = require("@coa/control-plane-client"); // CommonJS import
 * // import type { ControlPlaneServiceClientConfig } from "@coa/control-plane-client";
 * const config = {}; // type is ControlPlaneServiceClientConfig
 * const client = new ControlPlaneServiceClient(config);
 * const input = { // UpdateRuleInput
 *   namespaceId: "STRING_VALUE", // required
 *   ruleId: "STRING_VALUE", // required
 *   name: "STRING_VALUE",
 *   status: "pending_review" || "active" || "disabled",
 *   classUri: "STRING_VALUE",
 *   property: "STRING_VALUE",
 *   description: "STRING_VALUE",
 *   spec: "DOCUMENT_VALUE",
 *   turtle: "STRING_VALUE",
 *   expectedUpdatedAt: "STRING_VALUE",
 * };
 * const command = new UpdateRuleCommand(input);
 * const response = await client.send(command);
 * // { // UpdateRuleOutput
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
 * @param UpdateRuleCommandInput - {@link UpdateRuleCommandInput}
 * @returns {@link UpdateRuleCommandOutput}
 * @see {@link UpdateRuleCommandInput} for command's `input` shape.
 * @see {@link UpdateRuleCommandOutput} for command's `response` shape.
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
 * @example Review an inferred Rule by enabling it (status to active)
 * ```javascript
 * //
 * const input = {
 *   namespaceId: "8e1eaf86-6e9b-4cf4-91a7-285c74b485c0",
 *   ruleId: "d2b3c4e5-f6a7-4b8c-9d0e-1f2a3b4c5d6e",
 *   status: "active"
 * };
 * const command = new UpdateRuleCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   rule: {
 *     classUri: "https://ontology.example.com/claims/Claim",
 *     createdAt: "2026-10-24T18:05:00Z",
 *     description: "Flags claims filed more than 90 days after the incident.",
 *     kind: "cross_field",
 *     name: "Late filing over 90 days",
 *     ruleId: "d2b3c4e5-f6a7-4b8c-9d0e-1f2a3b4c5d6e",
 *     source: "llm_inferred",
 *     status: "active",
 *     updatedAt: "2026-10-24T18:10:00Z"
 *   }
 * }
 * *\/
 * ```
 *
 * @example Refuse an edit made from an out-of-date copy of a Rule
 * ```javascript
 * // The caller loaded the Rule when its updatedAt was 2026-10-24T18:10:00Z. Someone else has changed it since, so the update is refused and nothing is saved.
 * const input = {
 *   description: "Flags claims filed more than 60 days after the incident.",
 *   expectedUpdatedAt: "2026-10-24T18:10:00Z",
 *   namespaceId: "8e1eaf86-6e9b-4cf4-91a7-285c74b485c0",
 *   ruleId: "d2b3c4e5-f6a7-4b8c-9d0e-1f2a3b4c5d6e"
 * };
 * const command = new UpdateRuleCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* metadata only *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class UpdateRuleCommand extends $Command
  .classBuilder<
    UpdateRuleCommandInput,
    UpdateRuleCommandOutput,
    ControlPlaneServiceClientResolvedConfig,
    ServiceInputTypes,
    ServiceOutputTypes
  >()
  .ep(commonParams)
  .m(function (this: any, Command: any, cs: any, config: ControlPlaneServiceClientResolvedConfig, o: any) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
  })
  .s("ControlPlaneService", "UpdateRule", {})
  .n("ControlPlaneServiceClient", "UpdateRuleCommand")
  .sc(UpdateRule$)
  .build() {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateRuleInput;
      output: UpdateRuleOutput;
    };
    sdk: {
      input: UpdateRuleCommandInput;
      output: UpdateRuleCommandOutput;
    };
  };
}
