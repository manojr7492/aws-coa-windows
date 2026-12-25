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
import type { UndoStudioChangeInput, UndoStudioChangeOutput } from "../models/models_0";
import { UndoStudioChange$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
export { $Command };
/**
 * @public
 *
 * The input for {@link UndoStudioChangeCommand}.
 */
export interface UndoStudioChangeCommandInput extends UndoStudioChangeInput {}
/**
 * @public
 *
 * The output of {@link UndoStudioChangeCommand}.
 */
export interface UndoStudioChangeCommandOutput extends UndoStudioChangeOutput, __MetadataBearer {}

/**
 * Undo the newest change set in effect, as a new revision.
 *
 * Errors: 404 `ProposalNotFound` or `StudioDraftNotOpen`. 409 `DraftConflict` (with the current `revision`), `ProposalNotEditable` (with `status`), or `NothingToUndo`.
 *
 * No `clientToken`: a repeat of a write that landed names a revision the draft moved on from, so it is a 409 `DraftConflict` whose `revision` shows it landed.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ControlPlaneServiceClient, UndoStudioChangeCommand } from "@coa/control-plane-client"; // ES Modules import
 * // const { ControlPlaneServiceClient, UndoStudioChangeCommand } = require("@coa/control-plane-client"); // CommonJS import
 * // import type { ControlPlaneServiceClientConfig } from "@coa/control-plane-client";
 * const config = {}; // type is ControlPlaneServiceClientConfig
 * const client = new ControlPlaneServiceClient(config);
 * const input = { // UndoStudioChangeInput
 *   namespaceId: "STRING_VALUE", // required
 *   proposalId: "STRING_VALUE", // required
 *   expectedRevision: Number("int"), // required
 * };
 * const command = new UndoStudioChangeCommand(input);
 * const response = await client.send(command);
 * // { // UndoStudioChangeOutput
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
 * // };
 *
 * ```
 *
 * @param UndoStudioChangeCommandInput - {@link UndoStudioChangeCommandInput}
 * @returns {@link UndoStudioChangeCommandOutput}
 * @see {@link UndoStudioChangeCommandInput} for command's `input` shape.
 * @see {@link UndoStudioChangeCommandOutput} for command's `response` shape.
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
 * @example Undo the last change set
 * ```javascript
 * //
 * const input = {
 *   expectedRevision: 8,
 *   namespaceId: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
 *   proposalId: "0f1e2d3c-4b5a-4968-8776-655443322110"
 * };
 * const command = new UndoStudioChangeCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   canRedo: true,
 *   canUndo: false,
 *   created:   [],
 *   diff: {
 *     classes: {
 *       added: [
 *         "http://coa.amazon.com/namespace/a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d/ontology/induced#Legacy"
 *       ],
 *       changed:       [],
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
 *   revision: 9,
 *   warnings:   []
 * }
 * *\/
 * ```
 *
 * @public
 */
export class UndoStudioChangeCommand extends $Command
  .classBuilder<
    UndoStudioChangeCommandInput,
    UndoStudioChangeCommandOutput,
    ControlPlaneServiceClientResolvedConfig,
    ServiceInputTypes,
    ServiceOutputTypes
  >()
  .ep(commonParams)
  .m(function (this: any, Command: any, cs: any, config: ControlPlaneServiceClientResolvedConfig, o: any) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
  })
  .s("ControlPlaneService", "UndoStudioChange", {})
  .n("ControlPlaneServiceClient", "UndoStudioChangeCommand")
  .sc(UndoStudioChange$)
  .build() {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UndoStudioChangeInput;
      output: UndoStudioChangeOutput;
    };
    sdk: {
      input: UndoStudioChangeCommandInput;
      output: UndoStudioChangeCommandOutput;
    };
  };
}
