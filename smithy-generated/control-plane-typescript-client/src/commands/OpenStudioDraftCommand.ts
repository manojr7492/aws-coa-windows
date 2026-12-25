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
import type { OpenStudioDraftInput, OpenStudioDraftOutput } from "../models/models_0";
import { OpenStudioDraft$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
export { $Command };
/**
 * @public
 *
 * The input for {@link OpenStudioDraftCommand}.
 */
export interface OpenStudioDraftCommandInput extends OpenStudioDraftInput {}
/**
 * @public
 *
 * The output of {@link OpenStudioDraftCommand}.
 */
export interface OpenStudioDraftCommandOutput extends OpenStudioDraftOutput, __MetadataBearer {}

/**
 * Open the proposal in the Ontology designer: its draft starts as what accepting it would publish.
 *
 * Naturally idempotent, so there is no `clientToken`: a draft that already exists is returned as it is, whatever the proposal's status.
 *
 * Errors: 404 `ProposalNotFound`. 409 `ProposalNotEditable` (with `status`) when there is no draft yet and the proposal is not `pending`, `updated` or `accept_failed`. 409 `StudioConflict` when the namespace publishes another ontology, the proposal has no ontology, it cannot be merged onto the newest version, or the proposal was edited during each of three builds of the draft (open it again).
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ControlPlaneServiceClient, OpenStudioDraftCommand } from "@coa/control-plane-client"; // ES Modules import
 * // const { ControlPlaneServiceClient, OpenStudioDraftCommand } = require("@coa/control-plane-client"); // CommonJS import
 * // import type { ControlPlaneServiceClientConfig } from "@coa/control-plane-client";
 * const config = {}; // type is ControlPlaneServiceClientConfig
 * const client = new ControlPlaneServiceClient(config);
 * const input = { // OpenStudioDraftInput
 *   namespaceId: "STRING_VALUE", // required
 *   proposalId: "STRING_VALUE", // required
 * };
 * const command = new OpenStudioDraftCommand(input);
 * const response = await client.send(command);
 * // { // OpenStudioDraftOutput
 * //   proposalId: "STRING_VALUE", // required
 * //   status: "STRING_VALUE", // required
 * //   editable: true || false, // required
 * //   revision: Number("int"), // required
 * //   baseVersion: Number("int"),
 * //   headVersion: Number("int"),
 * //   rebaseRequired: true || false, // required
 * //   ontologyId: "STRING_VALUE", // required
 * //   counts: { // StudioDraftCounts
 * //     classes: Number("int"), // required
 * //     objectProperties: Number("int"), // required
 * //     datatypeProperties: Number("int"), // required
 * //     triplesMaps: Number("int"), // required
 * //   },
 * //   canUndo: true || false, // required
 * //   canRedo: true || false, // required
 * //   openedAt: "STRING_VALUE", // required
 * //   openedBy: "STRING_VALUE", // required
 * //   updatedAt: "STRING_VALUE", // required
 * //   updatedBy: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param OpenStudioDraftCommandInput - {@link OpenStudioDraftCommandInput}
 * @returns {@link OpenStudioDraftCommandOutput}
 * @see {@link OpenStudioDraftCommandInput} for command's `input` shape.
 * @see {@link OpenStudioDraftCommandOutput} for command's `response` shape.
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
 * @example Open a proposal in the Ontology designer
 * ```javascript
 * //
 * const input = {
 *   namespaceId: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
 *   proposalId: "0f1e2d3c-4b5a-4968-8776-655443322110"
 * };
 * const command = new OpenStudioDraftCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   baseVersion: 3,
 *   canRedo: false,
 *   canUndo: false,
 *   counts: {
 *     classes: 42,
 *     datatypeProperties: 120,
 *     objectProperties: 18,
 *     triplesMaps: 40
 *   },
 *   editable: true,
 *   headVersion: 3,
 *   ontologyId: "http://coa.amazon.com/namespace/a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d/ontology/induced#",
 *   openedAt: "2026-10-19T09:00:00+00:00",
 *   openedBy: "steward@example.com",
 *   proposalId: "0f1e2d3c-4b5a-4968-8776-655443322110",
 *   rebaseRequired: false,
 *   revision: 0,
 *   status: "pending",
 *   updatedAt: "2026-10-19T09:00:00+00:00",
 *   updatedBy: "steward@example.com"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class OpenStudioDraftCommand extends $Command
  .classBuilder<
    OpenStudioDraftCommandInput,
    OpenStudioDraftCommandOutput,
    ControlPlaneServiceClientResolvedConfig,
    ServiceInputTypes,
    ServiceOutputTypes
  >()
  .ep(commonParams)
  .m(function (this: any, Command: any, cs: any, config: ControlPlaneServiceClientResolvedConfig, o: any) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
  })
  .s("ControlPlaneService", "OpenStudioDraft", {})
  .n("ControlPlaneServiceClient", "OpenStudioDraftCommand")
  .sc(OpenStudioDraft$)
  .build() {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: OpenStudioDraftInput;
      output: OpenStudioDraftOutput;
    };
    sdk: {
      input: OpenStudioDraftCommandInput;
      output: OpenStudioDraftCommandOutput;
    };
  };
}
