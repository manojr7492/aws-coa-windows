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
import type { ApplyStudioChangeSetInput, ApplyStudioChangeSetOutput } from "../models/models_0";
import { ApplyStudioChangeSet$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
export { $Command };
/**
 * @public
 *
 * The input for {@link ApplyStudioChangeSetCommand}.
 */
export interface ApplyStudioChangeSetCommandInput extends ApplyStudioChangeSetInput {}
/**
 * @public
 *
 * The output of {@link ApplyStudioChangeSetCommand}.
 */
export interface ApplyStudioChangeSetCommandOutput extends ApplyStudioChangeSetOutput, __MetadataBearer {}

/**
 * Apply the selected ops of a pending change set (all of them without `opIndexes`) as one revision whose source is the assistant. On a newer revision than the one it was proposed on, the ops are checked again; when they no longer apply the change set is marked `stale` and nothing changes.
 *
 * Errors: 404 `ProposalNotFound`, `StudioDraftNotOpen` or `ChangeSetNotFound`. 409 `DraftConflict` (with the current `revision`), `ProposalNotEditable` (with `status`), `ChangeSetNotPending` (with `status`), `InvalidChange` (with `opIndex`) when the selected ops do not apply to the revision the change set was proposed on, or `ChangeSetStale` (with `opIndex` and `revision`) when they do not apply to a newer one. 422 `InvalidRequest` for a malformed id or `opIndexes`.
 *
 * No `clientToken`: a change set is applied at most once, so a repeat of an apply that landed is a 409 `ChangeSetNotPending` whose `status` is `applied`.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ControlPlaneServiceClient, ApplyStudioChangeSetCommand } from "@coa/control-plane-client"; // ES Modules import
 * // const { ControlPlaneServiceClient, ApplyStudioChangeSetCommand } = require("@coa/control-plane-client"); // CommonJS import
 * // import type { ControlPlaneServiceClientConfig } from "@coa/control-plane-client";
 * const config = {}; // type is ControlPlaneServiceClientConfig
 * const client = new ControlPlaneServiceClient(config);
 * const input = { // ApplyStudioChangeSetInput
 *   namespaceId: "STRING_VALUE", // required
 *   proposalId: "STRING_VALUE", // required
 *   changeSetId: "STRING_VALUE", // required
 *   expectedRevision: Number("int"), // required
 *   opIndexes: [ // StudioOpIndexList
 *     Number("int"),
 *   ],
 * };
 * const command = new ApplyStudioChangeSetCommand(input);
 * const response = await client.send(command);
 * // { // ApplyStudioChangeSetOutput
 * //   revision: Number("int"), // required
 * //   dryRun: true || false, // required
 * //   warnings: [ // StudioStringList // required
 * //     "STRING_VALUE",
 * //   ],
 * //   warningMessages: [ // StudioMessageList
 * //     { // StudioMessage
 * //       code: "STRING_VALUE", // required
 * //       params: { // StudioMessageParams // required
 * //         "<keys>": "STRING_VALUE",
 * //       },
 * //     },
 * //   ],
 * //   created: [ // required
 * //     "STRING_VALUE",
 * //   ],
 * //   diff: "DOCUMENT_VALUE", // required
 * //   canUndo: true || false, // required
 * //   canRedo: true || false, // required
 * //   changeSet: { // StudioChangeSet
 * //     changeSetId: "STRING_VALUE", // required
 * //     turnId: "STRING_VALUE",
 * //     status: "pending" || "applied" || "discarded", // required
 * //     createdAt: "STRING_VALUE",
 * //     createdRevision: Number("int"), // required
 * //     createdBy: "STRING_VALUE",
 * //     rationale: "STRING_VALUE", // required
 * //     rationaleWithheld: true || false,
 * //     ops: [ // StudioOpList // required
 * //       "DOCUMENT_VALUE",
 * //     ],
 * //     summary: [ // required
 * //       "STRING_VALUE",
 * //     ],
 * //     summaryMessages: [
 * //       {
 * //         code: "STRING_VALUE", // required
 * //         params: { // required
 * //           "<keys>": "STRING_VALUE",
 * //         },
 * //       },
 * //     ],
 * //     warnings: [ // required
 * //       "STRING_VALUE",
 * //     ],
 * //     warningMessages: [
 * //       {
 * //         code: "STRING_VALUE", // required
 * //         params: { // required
 * //           "<keys>": "STRING_VALUE",
 * //         },
 * //       },
 * //     ],
 * //     diffCounts: "DOCUMENT_VALUE",
 * //     appliedRevision: Number("int"),
 * //     appliedOpIndexes: [ // StudioOpIndexList
 * //       Number("int"),
 * //     ],
 * //     appliedBy: "STRING_VALUE",
 * //     appliedAt: "STRING_VALUE",
 * //     discardedBy: "STRING_VALUE",
 * //     discardedAt: "STRING_VALUE",
 * //     stale: { // StudioChangeSetStale
 * //       revision: Number("int"), // required
 * //       message: "STRING_VALUE", // required
 * //       opIndex: Number("int"), // required
 * //     },
 * //   },
 * // };
 *
 * ```
 *
 * @param ApplyStudioChangeSetCommandInput - {@link ApplyStudioChangeSetCommandInput}
 * @returns {@link ApplyStudioChangeSetCommandOutput}
 * @see {@link ApplyStudioChangeSetCommandInput} for command's `input` shape.
 * @see {@link ApplyStudioChangeSetCommandOutput} for command's `response` shape.
 * @see {@link ControlPlaneServiceClientResolvedConfig | config} for ControlPlaneServiceClient's `config` shape.
 *
 * @throws {@link NotFoundError} (client fault)
 *  Returned with HTTP 404 when the requested resource does not exist.
 *
 * @throws {@link StudioConflictError} (client fault)
 *  Returned with HTTP 409 when the Ontology designer refuses a request in the current state of the
 * draft, the proposal or the namespace. The engine sends it in its FastAPI error wrapper, so the
 * fields are under `detail`: `{"detail": {"code": "DraftConflict", "message": "...", "revision": 7}}`.
 * Each operation lists the codes it can return.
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
 * @example Apply all ops of a change set
 * ```javascript
 * //
 * const input = {
 *   changeSetId: "20261020T094000000000Z-7eea78bc",
 *   expectedRevision: 9,
 *   namespaceId: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
 *   proposalId: "0f1e2d3c-4b5a-4968-8776-655443322110"
 * };
 * const command = new ApplyStudioChangeSetCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   canRedo: false,
 *   canUndo: true,
 *   changeSet: {
 *     appliedAt: "2026-10-20T09:41:00+00:00",
 *     appliedBy: "steward@example.com",
 *     appliedOpIndexes: [
 *       0
 *     ],
 *     appliedRevision: 10,
 *     changeSetId: "20261020T094000000000Z-7eea78bc",
 *     createdAt: "2026-10-20T09:40:03+00:00",
 *     createdBy: "steward@example.com",
 *     createdRevision: 9,
 *     ops: [
 *       {
 *         iri: "http://coa.amazon.com/namespace/a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d/ontology/induced#Medication",
 *         op: "add_parent",
 *         parent: "http://coa.amazon.com/namespace/a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d/ontology/induced#Treatment"
 *       }
 *     ],
 *     rationale: "Medication is a kind of treatment in the clinical guidelines.",
 *     status: "applied",
 *     summary: [
 *       "Made Medication a subclass of Treatment"
 *     ],
 *     turnId: "20261020T093958000000Z-1c2d3e4f",
 *     warnings:     []
 *   },
 *   created:   [],
 *   diff: {
 *     classes: {
 *       added:       [],
 *       changed: [
 *         "http://coa.amazon.com/namespace/a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d/ontology/induced#Medication"
 *       ],
 *       removed:       []
 *     },
 *     datatypeProperties: {
 *       added:       [],
 *       changed:       [],
 *       removed:       []
 *     },
 *     objectProperties: {
 *       added:       [],
 *       changed:       [],
 *       removed:       []
 *     }
 *   },
 *   dryRun: false,
 *   revision: 10,
 *   warnings:   []
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ApplyStudioChangeSetCommand extends $Command
  .classBuilder<
    ApplyStudioChangeSetCommandInput,
    ApplyStudioChangeSetCommandOutput,
    ControlPlaneServiceClientResolvedConfig,
    ServiceInputTypes,
    ServiceOutputTypes
  >()
  .ep(commonParams)
  .m(function (this: any, Command: any, cs: any, config: ControlPlaneServiceClientResolvedConfig, o: any) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
  })
  .s("ControlPlaneService", "ApplyStudioChangeSet", {})
  .n("ControlPlaneServiceClient", "ApplyStudioChangeSetCommand")
  .sc(ApplyStudioChangeSet$)
  .build() {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ApplyStudioChangeSetInput;
      output: ApplyStudioChangeSetOutput;
    };
    sdk: {
      input: ApplyStudioChangeSetCommandInput;
      output: ApplyStudioChangeSetCommandOutput;
    };
  };
}
