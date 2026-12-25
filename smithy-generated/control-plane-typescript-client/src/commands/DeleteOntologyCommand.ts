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
import type { DeleteOntologyInput } from "../models/models_0";
import { DeleteOntology$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
export { $Command };
/**
 * @public
 *
 * The input for {@link DeleteOntologyCommand}.
 */
export interface DeleteOntologyCommandInput extends DeleteOntologyInput {}
/**
 * @public
 *
 * The output of {@link DeleteOntologyCommand}.
 */
export interface DeleteOntologyCommandOutput extends __MetadataBearer {}

/**
 * Delete an induced ontology and all its artifacts (graph triples,
 * vector embeddings, and registry entry) from a namespace.
 *
 * Async — returns **202** immediately: the registry entry is removed
 * synchronously (so ``ListOntologies`` no longer lists it — the client-visible
 * status), then the slower Neptune named-graph DROP and per-embedding AOSS
 * teardown run in the background. Clients poll ``ListOntologies`` until the id
 * is gone. This mirrors the async accept flow and avoids the API Gateway 29s
 * integration timeout (504) on large ontologies.
 *
 * The ontology id is a full IRI (contains ``://`` and ``#``), so it is passed
 * as a query parameter rather than a path label — API Gateway mangles a
 * URL-encoded ``#`` in a path segment (falls through to IAM auth → 403). This
 * mirrors the graph vertex-lookup endpoints (``/graph/class?uri=``).
 *
 * Returns 409 (ConflictError) while a deployment or another ontology's delete holds the
 * namespace's deploy lock, and while a version publish runs that snapshots this ontology or
 * would land while this delete stops serving it. While an upload of this ontology runs, or may
 * still start, its delete returns 409 too. Re-issued while this ontology's own delete
 * still runs, it returns 202 without starting a second one; if that delete failed but has not
 * released the lock yet, it returns 409 until it has. An ontology that exists only in the graph
 * (no registry entry) has no row to record its delete on, so a re-issue while that delete still
 * runs returns 409, and once it has finished 404. A re-issue after a delete stopped before it
 * finished runs it again, even when the ontology's graph and registry entry are already gone.
 * While induced ontologies exist in the namespace, a non-induced ontology's delete is refused
 * with 409, except a re-issue that finishes a delete that passed that check and began its
 * teardown. A registered ontology's teardown begins with its graph drop, so a re-issue after a
 * failed drop is refused again.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ControlPlaneServiceClient, DeleteOntologyCommand } from "@coa/control-plane-client"; // ES Modules import
 * // const { ControlPlaneServiceClient, DeleteOntologyCommand } = require("@coa/control-plane-client"); // CommonJS import
 * // import type { ControlPlaneServiceClientConfig } from "@coa/control-plane-client";
 * const config = {}; // type is ControlPlaneServiceClientConfig
 * const client = new ControlPlaneServiceClient(config);
 * const input = { // DeleteOntologyInput
 *   namespaceId: "STRING_VALUE", // required
 *   ontologyId: "STRING_VALUE", // required
 * };
 * const command = new DeleteOntologyCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeleteOntologyCommandInput - {@link DeleteOntologyCommandInput}
 * @returns {@link DeleteOntologyCommandOutput}
 * @see {@link DeleteOntologyCommandInput} for command's `input` shape.
 * @see {@link DeleteOntologyCommandOutput} for command's `response` shape.
 * @see {@link ControlPlaneServiceClientResolvedConfig | config} for ControlPlaneServiceClient's `config` shape.
 *
 * @throws {@link ConflictError} (client fault)
 *  Returned with HTTP 409 when a request conflicts with the current state of the resource, such as a duplicate.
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
 * @example Delete an induced ontology (async, 202)
 * ```javascript
 * //
 * const input = {
 *   namespaceId: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
 *   ontologyId: "http://coa.amazon.com/onto/sales-crm"
 * };
 * const command = new DeleteOntologyCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class DeleteOntologyCommand extends $Command
  .classBuilder<
    DeleteOntologyCommandInput,
    DeleteOntologyCommandOutput,
    ControlPlaneServiceClientResolvedConfig,
    ServiceInputTypes,
    ServiceOutputTypes
  >()
  .ep(commonParams)
  .m(function (this: any, Command: any, cs: any, config: ControlPlaneServiceClientResolvedConfig, o: any) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
  })
  .s("ControlPlaneService", "DeleteOntology", {})
  .n("ControlPlaneServiceClient", "DeleteOntologyCommand")
  .sc(DeleteOntology$)
  .build() {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteOntologyInput;
      output: {};
    };
    sdk: {
      input: DeleteOntologyCommandInput;
      output: DeleteOntologyCommandOutput;
    };
  };
}
