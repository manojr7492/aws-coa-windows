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
import type { ListRulesInput, ListRulesOutput } from "../models/models_1";
import { ListRules$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
export { $Command };
/**
 * @public
 *
 * The input for {@link ListRulesCommand}.
 */
export interface ListRulesCommandInput extends ListRulesInput {}
/**
 * @public
 *
 * The output of {@link ListRulesCommand}.
 */
export interface ListRulesCommandOutput extends ListRulesOutput, __MetadataBearer {}

/**
 * List all Rules in a namespace (value and cross-field). Not externally
 * paginated per page in the store, but the contract carries a token for parity.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ControlPlaneServiceClient, ListRulesCommand } from "@coa/control-plane-client"; // ES Modules import
 * // const { ControlPlaneServiceClient, ListRulesCommand } = require("@coa/control-plane-client"); // CommonJS import
 * // import type { ControlPlaneServiceClientConfig } from "@coa/control-plane-client";
 * const config = {}; // type is ControlPlaneServiceClientConfig
 * const client = new ControlPlaneServiceClient(config);
 * const input = { // ListRulesInput
 *   namespaceId: "STRING_VALUE", // required
 *   kind: "value" || "cross_field",
 *   status: "pending_review" || "active" || "disabled",
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListRulesCommand(input);
 * const response = await client.send(command);
 * // { // ListRulesOutput
 * //   rules: [ // RuleList // required
 * //     { // Rule
 * //       ruleId: "STRING_VALUE", // required
 * //       name: "STRING_VALUE", // required
 * //       kind: "value" || "cross_field", // required
 * //       source: "db_constraint" || "llm_inferred" || "user_added" || "imported", // required
 * //       status: "pending_review" || "active" || "disabled", // required
 * //       classUri: "STRING_VALUE",
 * //       property: "STRING_VALUE",
 * //       description: "STRING_VALUE",
 * //       spec: "DOCUMENT_VALUE",
 * //       turtle: "STRING_VALUE",
 * //       createdAt: "STRING_VALUE",
 * //       updatedAt: "STRING_VALUE",
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * //   publishedOutsideRules: true || false,
 * //   ontologyRemoved: true || false,
 * // };
 *
 * ```
 *
 * @param ListRulesCommandInput - {@link ListRulesCommandInput}
 * @returns {@link ListRulesCommandOutput}
 * @see {@link ListRulesCommandInput} for command's `input` shape.
 * @see {@link ListRulesCommandOutput} for command's `response` shape.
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
 * @example List all cross-field Rules pending review
 * ```javascript
 * //
 * const input = {
 *   kind: "cross_field",
 *   namespaceId: "8e1eaf86-6e9b-4cf4-91a7-285c74b485c0",
 *   status: "pending_review"
 * };
 * const command = new ListRulesCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   rules: [
 *     {
 *       classUri: "https://ontology.example.com/claims/Claim",
 *       createdAt: "2026-10-24T18:05:00Z",
 *       description: "Flags claims filed more than 90 days after the incident.",
 *       kind: "cross_field",
 *       name: "Late filing over 90 days",
 *       ruleId: "d2b3c4e5-f6a7-4b8c-9d0e-1f2a3b4c5d6e",
 *       source: "llm_inferred",
 *       status: "pending_review",
 *       updatedAt: "2026-10-24T18:05:00Z"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListRulesCommand extends $Command
  .classBuilder<
    ListRulesCommandInput,
    ListRulesCommandOutput,
    ControlPlaneServiceClientResolvedConfig,
    ServiceInputTypes,
    ServiceOutputTypes
  >()
  .ep(commonParams)
  .m(function (this: any, Command: any, cs: any, config: ControlPlaneServiceClientResolvedConfig, o: any) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
  })
  .s("ControlPlaneService", "ListRules", {})
  .n("ControlPlaneServiceClient", "ListRulesCommand")
  .sc(ListRules$)
  .build() {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListRulesInput;
      output: ListRulesOutput;
    };
    sdk: {
      input: ListRulesCommandInput;
      output: ListRulesCommandOutput;
    };
  };
}
