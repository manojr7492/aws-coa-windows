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
import type { AcceptProposalInput, AcceptProposalOutput } from "../models/models_0";
import { AcceptProposal$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
export { $Command };
/**
 * @public
 *
 * The input for {@link AcceptProposalCommand}.
 */
export interface AcceptProposalCommandInput extends AcceptProposalInput {}
/**
 * @public
 *
 * The output of {@link AcceptProposalCommand}.
 */
export interface AcceptProposalCommandOutput extends AcceptProposalOutput, __MetadataBearer {}

/**
 * Accept a proposal asynchronously: publish it as the namespace's next immutable ontology
 * version, and deploy that version unless `deploy` is false. Returns 202 with the proposal
 * flipped to ``accepting``. Clients poll ``GetProposal`` until ``status`` becomes ``accepted``
 * (with ``publishedVersion``) or ``accept_failed`` (``acceptError`` carries the reason).
 * ``accepted`` means published, not served. With `deploy` true, ``autoDeployStatus`` gives the
 * status of the deployment the accept started. It becomes ``DEPLOYED`` once the knowledge graph,
 * the search embeddings and ``ListOntologies`` have the version; the VKG loads the version's
 * mappings a few minutes later, or not at all when its reload fails. It stays ``DEPLOYED`` after a
 * later deployment or rollback replaces the version.
 * ``autoDeployHeld`` says why no deployment started. For ``BREAKING_METRICS`` it lists the ``metrics``; for a caller
 * whose grant declares `allowedMetrics` the list is empty and ``metricsHidden`` is true, with no count.
 *
 * Naturally idempotent, so there is no `clientToken`: accepting an
 * already-accepted proposal returns ``accepted`` without publishing again,
 * and a repeat while the first accept is in progress is a ConflictError (409).
 *
 * An accept checks the R2RML it would publish: the proposal's or, for a proposal open in the Ontology
 * designer, its draft's. R2RML that declares an `rr:sqlQuery` view (stored before views were refused)
 * is refused with 422, `\{"detail": "<message>"\}`, before anything is published. R2RML with an
 * `rr:tableName` that is not a SQL identifier path is not published either: the proposal reads
 * ``accept_failed``, with an ``acceptError`` that names the literal. A map of the version the
 * proposal merges onto that reads a view or names such a table (a version published before these
 * checks) is left out of the new version, and the rest is published. Nor is a new version published
 * whose mapping reads a table or column that the approved source catalog does not have (removed by
 * a re-scan, or not approved): the proposal reads ``accept_failed``, with an ``acceptError`` that
 * names them.
 *
 * A proposal open in the Ontology designer is accepted as its draft: the revision named by `expectedRevision`
 * is published, in replace mode, as the whole next version. Errors carry `detail.code`: 422
 * `ExpectedRevisionRequired` without `expectedRevision`; 409 `DraftConflict` (with the current
 * `revision`) when the draft moved on; 409 `ProposalNotEditable` (with `status`) when another accept,
 * a reject or a cancel changed the proposal's status while this request ran: this accept did not
 * run, and when `status` is `accepting`, ``GetProposal`` shows the other accept's result once it ends;
 * 409 `RebaseRequired` (with `baseVersion` and `headVersion`) when a newer version was published
 * after the draft was built. When a newer version lands after those checks the publish fails
 * instead: ``accept_failed``, with an ``acceptError`` that advises a rebase and `acceptProgress.code`
 * set to `RebaseRequired` on the proposal row.
 *
 * Those three 409s are a `StudioConflictError`, `\{"detail": \{"code", "message", ...\}\}`. The other 409s
 * are a `ConflictError`, which the engine sends as `\{"detail": "<message>"\}`.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ControlPlaneServiceClient, AcceptProposalCommand } from "@coa/control-plane-client"; // ES Modules import
 * // const { ControlPlaneServiceClient, AcceptProposalCommand } = require("@coa/control-plane-client"); // CommonJS import
 * // import type { ControlPlaneServiceClientConfig } from "@coa/control-plane-client";
 * const config = {}; // type is ControlPlaneServiceClientConfig
 * const client = new ControlPlaneServiceClient(config);
 * const input = { // AcceptProposalInput
 *   namespaceId: "STRING_VALUE", // required
 *   proposalId: "STRING_VALUE", // required
 *   ontologyId: "STRING_VALUE",
 *   deploy: true || false,
 *   expectedRevision: Number("int"),
 * };
 * const command = new AcceptProposalCommand(input);
 * const response = await client.send(command);
 * // { // AcceptProposalOutput
 * //   proposalId: "STRING_VALUE", // required
 * //   status: "inducing" || "pending" || "accepting" || "embeddings_sync" || "accepted" || "accept_failed" || "rejected" || "cancelled" || "updated" || "failed", // required
 * // };
 *
 * ```
 *
 * @param AcceptProposalCommandInput - {@link AcceptProposalCommandInput}
 * @returns {@link AcceptProposalCommandOutput}
 * @see {@link AcceptProposalCommandInput} for command's `input` shape.
 * @see {@link AcceptProposalCommandOutput} for command's `response` shape.
 * @see {@link ControlPlaneServiceClientResolvedConfig | config} for ControlPlaneServiceClient's `config` shape.
 *
 * @throws {@link NotFoundError} (client fault)
 *  Returned with HTTP 404 when the requested resource does not exist.
 *
 * @throws {@link ConflictError} (client fault)
 *  Returned with HTTP 409 when a request conflicts with the current state of the resource, such as a duplicate.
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
 * @example Accept a proposal into its target ontology
 * ```javascript
 * //
 * const input = {
 *   namespaceId: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
 *   ontologyId: "ont-sales-2026",
 *   proposalId: "7c2e9a1b-4d6f-4b8a-9e3c-1f0a2b5d7c9e"
 * };
 * const command = new AcceptProposalCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   proposalId: "7c2e9a1b-4d6f-4b8a-9e3c-1f0a2b5d7c9e",
 *   status: "accepting"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class AcceptProposalCommand extends $Command
  .classBuilder<
    AcceptProposalCommandInput,
    AcceptProposalCommandOutput,
    ControlPlaneServiceClientResolvedConfig,
    ServiceInputTypes,
    ServiceOutputTypes
  >()
  .ep(commonParams)
  .m(function (this: any, Command: any, cs: any, config: ControlPlaneServiceClientResolvedConfig, o: any) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
  })
  .s("ControlPlaneService", "AcceptProposal", {})
  .n("ControlPlaneServiceClient", "AcceptProposalCommand")
  .sc(AcceptProposal$)
  .build() {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: AcceptProposalInput;
      output: AcceptProposalOutput;
    };
    sdk: {
      input: AcceptProposalCommandInput;
      output: AcceptProposalCommandOutput;
    };
  };
}
