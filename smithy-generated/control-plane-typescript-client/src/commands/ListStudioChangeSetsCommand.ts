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
import type { ListStudioChangeSetsInput, ListStudioChangeSetsOutput } from "../models/models_0";
import { ListStudioChangeSets$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
export { $Command };
/**
 * @public
 *
 * The input for {@link ListStudioChangeSetsCommand}.
 */
export interface ListStudioChangeSetsCommandInput extends ListStudioChangeSetsInput {}
/**
 * @public
 *
 * The output of {@link ListStudioChangeSetsCommand}.
 */
export interface ListStudioChangeSetsCommandOutput extends ListStudioChangeSetsOutput, __MetadataBearer {}

/**
 * List the change sets the assistant proposed, oldest first, one page at a time.
 *
 * Keep paging until `nextToken` is absent; with `status`, a page can hold fewer change sets than `maxResults`, even none, while more follow. A page also holds at most 4000000 bytes of change sets (as UTF-8 JSON) and ends early before the one that would pass it; a single larger change set comes on a page of its own. `revision` describes the draft, not the page: every page carries it, read at the time of that request. A token only resumes the listing it was minted for (the same draft and `status`); a malformed token, or one from another listing, is a 400.
 *
 * Errors: 404 `ProposalNotFound` or `StudioDraftNotOpen`.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ControlPlaneServiceClient, ListStudioChangeSetsCommand } from "@coa/control-plane-client"; // ES Modules import
 * // const { ControlPlaneServiceClient, ListStudioChangeSetsCommand } = require("@coa/control-plane-client"); // CommonJS import
 * // import type { ControlPlaneServiceClientConfig } from "@coa/control-plane-client";
 * const config = {}; // type is ControlPlaneServiceClientConfig
 * const client = new ControlPlaneServiceClient(config);
 * const input = { // ListStudioChangeSetsInput
 *   namespaceId: "STRING_VALUE", // required
 *   proposalId: "STRING_VALUE", // required
 *   status: "pending" || "applied" || "discarded",
 *   nextToken: "STRING_VALUE",
 *   maxResults: Number("int"),
 * };
 * const command = new ListStudioChangeSetsCommand(input);
 * const response = await client.send(command);
 * // { // ListStudioChangeSetsOutput
 * //   nextToken: "STRING_VALUE",
 * //   revision: Number("int"), // required
 * //   changeSets: [ // StudioChangeSetList // required
 * //     { // StudioChangeSet
 * //       changeSetId: "STRING_VALUE", // required
 * //       turnId: "STRING_VALUE",
 * //       status: "pending" || "applied" || "discarded", // required
 * //       createdAt: "STRING_VALUE",
 * //       createdRevision: Number("int"), // required
 * //       createdBy: "STRING_VALUE",
 * //       rationale: "STRING_VALUE", // required
 * //       rationaleWithheld: true || false,
 * //       ops: [ // StudioOpList // required
 * //         "DOCUMENT_VALUE",
 * //       ],
 * //       summary: [ // StudioStringList // required
 * //         "STRING_VALUE",
 * //       ],
 * //       summaryMessages: [ // StudioMessageList
 * //         { // StudioMessage
 * //           code: "STRING_VALUE", // required
 * //           params: { // StudioMessageParams // required
 * //             "<keys>": "STRING_VALUE",
 * //           },
 * //         },
 * //       ],
 * //       warnings: [ // required
 * //         "STRING_VALUE",
 * //       ],
 * //       warningMessages: [
 * //         {
 * //           code: "STRING_VALUE", // required
 * //           params: { // required
 * //             "<keys>": "STRING_VALUE",
 * //           },
 * //         },
 * //       ],
 * //       diffCounts: "DOCUMENT_VALUE",
 * //       appliedRevision: Number("int"),
 * //       appliedOpIndexes: [ // StudioOpIndexList
 * //         Number("int"),
 * //       ],
 * //       appliedBy: "STRING_VALUE",
 * //       appliedAt: "STRING_VALUE",
 * //       discardedBy: "STRING_VALUE",
 * //       discardedAt: "STRING_VALUE",
 * //       stale: { // StudioChangeSetStale
 * //         revision: Number("int"), // required
 * //         message: "STRING_VALUE", // required
 * //         opIndex: Number("int"), // required
 * //       },
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param ListStudioChangeSetsCommandInput - {@link ListStudioChangeSetsCommandInput}
 * @returns {@link ListStudioChangeSetsCommandOutput}
 * @see {@link ListStudioChangeSetsCommandInput} for command's `input` shape.
 * @see {@link ListStudioChangeSetsCommandOutput} for command's `response` shape.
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
 * @example List the pending change sets
 * ```javascript
 * //
 * const input = {
 *   namespaceId: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
 *   proposalId: "0f1e2d3c-4b5a-4968-8776-655443322110",
 *   status: "pending"
 * };
 * const command = new ListStudioChangeSetsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   changeSets: [
 *     {
 *       changeSetId: "20261020T094000000000Z-7eea78bc",
 *       createdAt: "2026-10-20T09:40:03+00:00",
 *       createdBy: "steward@example.com",
 *       createdRevision: 9,
 *       diffCounts: {
 *         classes: {
 *           added: 0,
 *           changed: 1,
 *           removed: 0
 *         },
 *         datatypeProperties: {
 *           added: 0,
 *           changed: 0,
 *           removed: 0
 *         },
 *         objectProperties: {
 *           added: 0,
 *           changed: 0,
 *           removed: 0
 *         }
 *       },
 *       ops: [
 *         {
 *           iri: "http://coa.amazon.com/namespace/a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d/ontology/induced#Medication",
 *           op: "add_parent",
 *           parent: "http://coa.amazon.com/namespace/a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d/ontology/induced#Treatment"
 *         }
 *       ],
 *       rationale: "Medication is a kind of treatment in the clinical guidelines.",
 *       status: "pending",
 *       summary: [
 *         "Made Medication a subclass of Treatment"
 *       ],
 *       turnId: "20261020T093958000000Z-1c2d3e4f",
 *       warnings:       []
 *     }
 *   ],
 *   revision: 9
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListStudioChangeSetsCommand extends $Command
  .classBuilder<
    ListStudioChangeSetsCommandInput,
    ListStudioChangeSetsCommandOutput,
    ControlPlaneServiceClientResolvedConfig,
    ServiceInputTypes,
    ServiceOutputTypes
  >()
  .ep(commonParams)
  .m(function (this: any, Command: any, cs: any, config: ControlPlaneServiceClientResolvedConfig, o: any) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
  })
  .s("ControlPlaneService", "ListStudioChangeSets", {})
  .n("ControlPlaneServiceClient", "ListStudioChangeSetsCommand")
  .sc(ListStudioChangeSets$)
  .build() {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListStudioChangeSetsInput;
      output: ListStudioChangeSetsOutput;
    };
    sdk: {
      input: ListStudioChangeSetsCommandInput;
      output: ListStudioChangeSetsCommandOutput;
    };
  };
}
