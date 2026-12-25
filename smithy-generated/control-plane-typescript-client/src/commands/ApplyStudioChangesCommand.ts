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
import type { ApplyStudioChangesInput, ApplyStudioChangesOutput } from "../models/models_0";
import { ApplyStudioChanges$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
export { $Command };
/**
 * @public
 *
 * The input for {@link ApplyStudioChangesCommand}.
 */
export interface ApplyStudioChangesCommandInput extends ApplyStudioChangesInput {}
/**
 * @public
 *
 * The output of {@link ApplyStudioChangesCommand}.
 */
export interface ApplyStudioChangesCommandOutput extends ApplyStudioChangesOutput, __MetadataBearer {}

/**
 * Apply a change set to `expectedRevision`: all ops or none. With `dryRun` the result is computed and nothing is stored.
 *
 * Errors: 404 `ProposalNotFound` or `StudioDraftNotOpen`. 409 `DraftConflict` (with the current `revision`) when the draft moved on. 409 `ProposalNotEditable` (with `status`) once the proposal left review, a dry run included. 409 `InvalidChange` (with `opIndex`) when an op does not apply, including an `update_property` that gives a mapped property a domain outside the classes its TriplesMap maps and their parents, a datatype other than its column's `rr:datatype`, or a range outside the class its join reaches and its parents, a `remove_parent` or `set_match` that takes away the parent such a domain or range needs, a `replace_datatype` from a datatype the mapping uses to one that is not XSD, and a `replace_datatype` that would retype a mapped property whose column keeps another `rr:datatype`. 422 `InvalidChange` (with `opIndex`) when an op does not parse: an unknown `op`, or a missing or extra field. 422 when there are no ops, more than 100, or more than 2097152 bytes of them.
 *
 * Through the REST API, the web application firewall refuses a request body over 8 KB with a bare 403 before the service sees it, so send a larger change set in several requests.
 *
 * No `clientToken`: every write names `expectedRevision`, so a repeat of a change set that was stored is a 409 `DraftConflict` whose `revision` shows it landed. A dry run stores nothing and can be repeated.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ControlPlaneServiceClient, ApplyStudioChangesCommand } from "@coa/control-plane-client"; // ES Modules import
 * // const { ControlPlaneServiceClient, ApplyStudioChangesCommand } = require("@coa/control-plane-client"); // CommonJS import
 * // import type { ControlPlaneServiceClientConfig } from "@coa/control-plane-client";
 * const config = {}; // type is ControlPlaneServiceClientConfig
 * const client = new ControlPlaneServiceClient(config);
 * const input = { // ApplyStudioChangesInput
 *   namespaceId: "STRING_VALUE", // required
 *   proposalId: "STRING_VALUE", // required
 *   ops: [ // StudioOpList // required
 *     "DOCUMENT_VALUE",
 *   ],
 *   expectedRevision: Number("int"), // required
 *   dryRun: true || false,
 * };
 * const command = new ApplyStudioChangesCommand(input);
 * const response = await client.send(command);
 * // { // ApplyStudioChangesOutput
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
 * @param ApplyStudioChangesCommandInput - {@link ApplyStudioChangesCommandInput}
 * @returns {@link ApplyStudioChangesCommandOutput}
 * @see {@link ApplyStudioChangesCommandInput} for command's `input` shape.
 * @see {@link ApplyStudioChangesCommandOutput} for command's `response` shape.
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
 * @example Delete a class and the properties that use it
 * ```javascript
 * //
 * const input = {
 *   expectedRevision: 7,
 *   namespaceId: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
 *   ops: [
 *     {
 *       cascade: "delete",
 *       iri: "http://coa.amazon.com/namespace/a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d/ontology/induced#Legacy",
 *       op: "delete_class"
 *     }
 *   ],
 *   proposalId: "0f1e2d3c-4b5a-4968-8776-655443322110"
 * };
 * const command = new ApplyStudioChangesCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   canRedo: false,
 *   canUndo: true,
 *   created:   [],
 *   diff: {
 *     classes: {
 *       added:       [],
 *       changed:       [],
 *       removed: [
 *         "http://coa.amazon.com/namespace/a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d/ontology/induced#Legacy"
 *       ]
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
 *   revision: 8,
 *   warnings:   []
 * }
 * *\/
 * ```
 *
 * @example Repair a malformed datatype token that came with the proposal
 * ```javascript
 * //
 * const input = {
 *   dryRun: true,
 *   expectedRevision: 7,
 *   namespaceId: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
 *   ops: [
 *     {
 *       from: "http://www.w3.org/2001/XMLSchema#datetime",
 *       op: "replace_datatype",
 *       to: "http://www.w3.org/2001/XMLSchema#dateTime"
 *     }
 *   ],
 *   proposalId: "0f1e2d3c-4b5a-4968-8776-655443322110"
 * };
 * const command = new ApplyStudioChangesCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   canRedo: false,
 *   canUndo: true,
 *   created:   [],
 *   diff: {
 *     classes: {
 *       added:       [],
 *       changed:       [],
 *       removed:       []
 *     },
 *     datatypeProperties: {
 *       added:       [],
 *       changed: [
 *         "http://coa.amazon.com/namespace/a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d/ontology/induced#order_date"
 *       ],
 *       removed:       []
 *     },
 *     objectProperties: {
 *       added:       [],
 *       changed:       [],
 *       removed:       []
 *     }
 *   },
 *   dryRun: true,
 *   revision: 7,
 *   warnings:   []
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ApplyStudioChangesCommand extends $Command
  .classBuilder<
    ApplyStudioChangesCommandInput,
    ApplyStudioChangesCommandOutput,
    ControlPlaneServiceClientResolvedConfig,
    ServiceInputTypes,
    ServiceOutputTypes
  >()
  .ep(commonParams)
  .m(function (this: any, Command: any, cs: any, config: ControlPlaneServiceClientResolvedConfig, o: any) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
  })
  .s("ControlPlaneService", "ApplyStudioChanges", {})
  .n("ControlPlaneServiceClient", "ApplyStudioChangesCommand")
  .sc(ApplyStudioChanges$)
  .build() {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ApplyStudioChangesInput;
      output: ApplyStudioChangesOutput;
    };
    sdk: {
      input: ApplyStudioChangesCommandInput;
      output: ApplyStudioChangesCommandOutput;
    };
  };
}
