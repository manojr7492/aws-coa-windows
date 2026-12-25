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
import type { ListStudioHistoryInput, ListStudioHistoryOutput } from "../models/models_0";
import { ListStudioHistory$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
export { $Command };
/**
 * @public
 *
 * The input for {@link ListStudioHistoryCommand}.
 */
export interface ListStudioHistoryCommandInput extends ListStudioHistoryInput {}
/**
 * @public
 *
 * The output of {@link ListStudioHistoryCommand}.
 */
export interface ListStudioHistoryCommandOutput extends ListStudioHistoryOutput, __MetadataBearer {}

/**
 * List the draft's revisions, newest first, one page at a time.
 *
 * Keep paging until `nextToken` is absent. `revision`, `canUndo` and `canRedo` describe the draft,
 * not the page: every page carries them, read at the time of that request. A token only resumes the
 * draft it was minted for; a malformed token, or one from another draft, is a 400.
 *
 * Errors: 404 `ProposalNotFound` or `StudioDraftNotOpen`.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ControlPlaneServiceClient, ListStudioHistoryCommand } from "@coa/control-plane-client"; // ES Modules import
 * // const { ControlPlaneServiceClient, ListStudioHistoryCommand } = require("@coa/control-plane-client"); // CommonJS import
 * // import type { ControlPlaneServiceClientConfig } from "@coa/control-plane-client";
 * const config = {}; // type is ControlPlaneServiceClientConfig
 * const client = new ControlPlaneServiceClient(config);
 * const input = { // ListStudioHistoryInput
 *   namespaceId: "STRING_VALUE", // required
 *   proposalId: "STRING_VALUE", // required
 *   nextToken: "STRING_VALUE",
 *   maxResults: Number("int"),
 * };
 * const command = new ListStudioHistoryCommand(input);
 * const response = await client.send(command);
 * // { // ListStudioHistoryOutput
 * //   nextToken: "STRING_VALUE",
 * //   revision: Number("int"), // required
 * //   entries: [ // StudioHistoryEntryList // required
 * //     { // StudioHistoryEntry
 * //       revision: Number("int"), // required
 * //       kind: "open" || "apply" || "undo" || "redo" || "rebase", // required
 * //       source: "user" || "agent", // required
 * //       rationale: "STRING_VALUE",
 * //       rationaleWithheld: true || false,
 * //       changeSetId: "STRING_VALUE",
 * //       author: "STRING_VALUE",
 * //       at: "STRING_VALUE",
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
 * //       opCount: Number("int"), // required
 * //       target: Number("int"),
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
 * //       active: true || false, // required
 * //       undone: true || false, // required
 * //     },
 * //   ],
 * //   canUndo: true || false, // required
 * //   canRedo: true || false, // required
 * // };
 *
 * ```
 *
 * @param ListStudioHistoryCommandInput - {@link ListStudioHistoryCommandInput}
 * @returns {@link ListStudioHistoryCommandOutput}
 * @see {@link ListStudioHistoryCommandInput} for command's `input` shape.
 * @see {@link ListStudioHistoryCommandOutput} for command's `response` shape.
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
 * @example List the newest revisions
 * ```javascript
 * //
 * const input = {
 *   maxResults: 2,
 *   namespaceId: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
 *   proposalId: "0f1e2d3c-4b5a-4968-8776-655443322110"
 * };
 * const command = new ListStudioHistoryCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   canRedo: false,
 *   canUndo: true,
 *   entries: [
 *     {
 *       active: true,
 *       at: "2026-10-19T09:41:00+00:00",
 *       author: "steward@example.com",
 *       changeSetId: "20261020T094100000000Z-3f9b0add",
 *       kind: "apply",
 *       opCount: 1,
 *       rationale: "Legacy duplicates Customer and no table maps to it.",
 *       revision: 8,
 *       source: "agent",
 *       summary: [
 *         "Deleted class Legacy (delete its properties)"
 *       ],
 *       summaryMessages: [
 *         {
 *           code: "DELETE_CLASS_DELETE",
 *           params: {
 *             term: "Legacy"
 *           }
 *         }
 *       ],
 *       undone: false,
 *       warnings:       []
 *     },
 *     {
 *       active: true,
 *       at: "2026-10-19T09:40:00+00:00",
 *       author: "steward@example.com",
 *       kind: "apply",
 *       opCount: 1,
 *       revision: 7,
 *       source: "user",
 *       summary: [
 *         "Added class Shipment"
 *       ],
 *       summaryMessages: [
 *         {
 *           code: "ADD_CLASS",
 *           params: {
 *             label: "Shipment"
 *           }
 *         }
 *       ],
 *       undone: false,
 *       warnings:       []
 *     }
 *   ],
 *   nextToken: "eyJQSyI6IjBmMWUyZDNjLTRiNWEtNDk2OC04Nzc2LTY1NTQ0MzMyMjExMCIsIlNLIjoiNiIsInNjb3BlIjoic3R1ZGlvLWhpc3Rvcnk6YTFiMmMzZDQtZTVmNi00YTdiLThjOWQtMGUxZjJhM2I0YzVkOjBmMWUyZDNjLTRiNWEtNDk2OC04Nzc2LTY1NTQ0MzMyMjExMCJ9",
 *   revision: 8
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListStudioHistoryCommand extends $Command
  .classBuilder<
    ListStudioHistoryCommandInput,
    ListStudioHistoryCommandOutput,
    ControlPlaneServiceClientResolvedConfig,
    ServiceInputTypes,
    ServiceOutputTypes
  >()
  .ep(commonParams)
  .m(function (this: any, Command: any, cs: any, config: ControlPlaneServiceClientResolvedConfig, o: any) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
  })
  .s("ControlPlaneService", "ListStudioHistory", {})
  .n("ControlPlaneServiceClient", "ListStudioHistoryCommand")
  .sc(ListStudioHistory$)
  .build() {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListStudioHistoryInput;
      output: ListStudioHistoryOutput;
    };
    sdk: {
      input: ListStudioHistoryCommandInput;
      output: ListStudioHistoryCommandOutput;
    };
  };
}
