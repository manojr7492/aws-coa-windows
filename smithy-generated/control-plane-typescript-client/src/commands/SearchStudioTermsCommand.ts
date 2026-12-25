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
import type { SearchStudioTermsInput, SearchStudioTermsOutput } from "../models/models_0";
import { SearchStudioTerms$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
export { $Command };
/**
 * @public
 *
 * The input for {@link SearchStudioTermsCommand}.
 */
export interface SearchStudioTermsCommandInput extends SearchStudioTermsInput {}
/**
 * @public
 *
 * The output of {@link SearchStudioTermsCommand}.
 */
export interface SearchStudioTermsCommandOutput extends SearchStudioTermsOutput, __MetadataBearer {}

/**
 * Search the draft's terms by label or IRI.
 *
 * Not paginated on purpose: a search answers its best `limit` hits, ranked, and a caller who does
 * not find a term narrows `q` or `kind` rather than paging through weaker matches.
 *
 * Errors: 404 `ProposalNotFound` or `StudioDraftNotOpen`. 422 when `q` is empty or longer than 200 characters, `kind` is unknown, or `limit` is out of range.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ControlPlaneServiceClient, SearchStudioTermsCommand } from "@coa/control-plane-client"; // ES Modules import
 * // const { ControlPlaneServiceClient, SearchStudioTermsCommand } = require("@coa/control-plane-client"); // CommonJS import
 * // import type { ControlPlaneServiceClientConfig } from "@coa/control-plane-client";
 * const config = {}; // type is ControlPlaneServiceClientConfig
 * const client = new ControlPlaneServiceClient(config);
 * const input = { // SearchStudioTermsInput
 *   namespaceId: "STRING_VALUE", // required
 *   proposalId: "STRING_VALUE", // required
 *   q: "STRING_VALUE", // required
 *   kind: "class" || "objectProperty" || "datatypeProperty",
 *   limit: Number("int"),
 * };
 * const command = new SearchStudioTermsCommand(input);
 * const response = await client.send(command);
 * // { // SearchStudioTermsOutput
 * //   revision: Number("int"), // required
 * //   terms: [ // StudioTermHitList // required
 * //     { // StudioTermHit
 * //       iri: "STRING_VALUE", // required
 * //       label: "STRING_VALUE", // required
 * //       kind: "class" || "objectProperty" || "datatypeProperty", // required
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param SearchStudioTermsCommandInput - {@link SearchStudioTermsCommandInput}
 * @returns {@link SearchStudioTermsCommandOutput}
 * @see {@link SearchStudioTermsCommandInput} for command's `input` shape.
 * @see {@link SearchStudioTermsCommandOutput} for command's `response` shape.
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
 * @example Find classes by label
 * ```javascript
 * //
 * const input = {
 *   kind: "class",
 *   limit: 10,
 *   namespaceId: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
 *   proposalId: "0f1e2d3c-4b5a-4968-8776-655443322110",
 *   q: "cust"
 * };
 * const command = new SearchStudioTermsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   revision: 7,
 *   terms: [
 *     {
 *       iri: "http://coa.amazon.com/namespace/a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d/ontology/induced#Customer",
 *       kind: "class",
 *       label: "Customer"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class SearchStudioTermsCommand extends $Command
  .classBuilder<
    SearchStudioTermsCommandInput,
    SearchStudioTermsCommandOutput,
    ControlPlaneServiceClientResolvedConfig,
    ServiceInputTypes,
    ServiceOutputTypes
  >()
  .ep(commonParams)
  .m(function (this: any, Command: any, cs: any, config: ControlPlaneServiceClientResolvedConfig, o: any) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
  })
  .s("ControlPlaneService", "SearchStudioTerms", {})
  .n("ControlPlaneServiceClient", "SearchStudioTermsCommand")
  .sc(SearchStudioTerms$)
  .build() {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: SearchStudioTermsInput;
      output: SearchStudioTermsOutput;
    };
    sdk: {
      input: SearchStudioTermsCommandInput;
      output: SearchStudioTermsCommandOutput;
    };
  };
}
