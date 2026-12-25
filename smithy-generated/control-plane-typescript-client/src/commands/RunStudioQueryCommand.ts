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
import type { RunStudioQueryInput, RunStudioQueryOutput } from "../models/models_0";
import { RunStudioQuery$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
export { $Command };
/**
 * @public
 *
 * The input for {@link RunStudioQueryCommand}.
 */
export interface RunStudioQueryCommandInput extends RunStudioQueryInput {}
/**
 * @public
 *
 * The output of {@link RunStudioQueryCommand}.
 */
export interface RunStudioQueryCommandOutput extends RunStudioQueryOutput, __MetadataBearer {}

/**
 * Run one read-only query of the console: SPARQL on the draft's current revision, or openCypher on the documents' lexical graph. At most 1,000 rows come back within 20 seconds. SPARQL may not name graphs (`FROM`, `FROM NAMED`, `GRAPH`, `SERVICE`): the server chooses them. Every Cypher node pattern must carry one of the namespace's labels. A Cypher variable-length relationship needs an upper bound written in digits, at least as large as its lower bound, and the upper bounds of all of a query's variable-length relationships, wherever they are (`MATCH`, `WHERE` patterns, pattern comprehensions, `EXISTS` and `shortestPath`), add up to at most 4 hops, such as `-[*1..4]-`; `[*]`, `[*2..]`, `[*9..1]` and quantified path patterns are refused. `CONSTRUCT` and `DESCRIBE` results are `subject`, `predicate`, `object` rows.
 *
 * A POST only because the query is a body. It only reads (the graph it may load for the revision is a cache), so a repeat is safe and there is no `clientToken`.
 *
 * Errors: 404 `ProposalNotFound` or `StudioDraftNotOpen`. 409 `ProposalNotEditable` (with `status`) for SPARQL on a draft no longer under review. 422 `QueryRefused` for a query the guards refuse or Neptune finds malformed. 502 `QueryFailed` when the graph database cannot run the query, for example when it runs out of memory for it; the message never names the database's own error. 504 `QueryTimeout`.
 *
 * Through the REST API, the web application firewall refuses a request body over 8 KB with a bare 403 before the service sees it, so shorten a longer query.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ControlPlaneServiceClient, RunStudioQueryCommand } from "@coa/control-plane-client"; // ES Modules import
 * // const { ControlPlaneServiceClient, RunStudioQueryCommand } = require("@coa/control-plane-client"); // CommonJS import
 * // import type { ControlPlaneServiceClientConfig } from "@coa/control-plane-client";
 * const config = {}; // type is ControlPlaneServiceClientConfig
 * const client = new ControlPlaneServiceClient(config);
 * const input = { // RunStudioQueryInput
 *   namespaceId: "STRING_VALUE", // required
 *   proposalId: "STRING_VALUE", // required
 *   language: "sparql" || "cypher", // required
 *   target: "draft" || "lexical", // required
 *   query: "STRING_VALUE", // required
 * };
 * const command = new RunStudioQueryCommand(input);
 * const response = await client.send(command);
 * // { // RunStudioQueryOutput
 * //   language: "sparql" || "cypher", // required
 * //   target: "draft" || "lexical", // required
 * //   revision: Number("int"), // required
 * //   form: "STRING_VALUE", // required
 * //   columns: [ // StudioStringList // required
 * //     "STRING_VALUE",
 * //   ],
 * //   rows: [ // StudioQueryRowList // required
 * //     [ // StudioQueryRow
 * //       { // StudioQueryCell
 * //         type: "uri" || "literal" || "bnode" || "value", // required
 * //         value: "STRING_VALUE", // required
 * //         datatype: "STRING_VALUE",
 * //         lang: "STRING_VALUE",
 * //       },
 * //     ],
 * //   ],
 * //   rowCount: Number("int"), // required
 * //   truncated: true || false, // required
 * //   elapsedMs: Number("int"), // required
 * // };
 *
 * ```
 *
 * @param RunStudioQueryCommandInput - {@link RunStudioQueryCommandInput}
 * @returns {@link RunStudioQueryCommandOutput}
 * @see {@link RunStudioQueryCommandInput} for command's `input` shape.
 * @see {@link RunStudioQueryCommandOutput} for command's `response` shape.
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
 * @throws {@link StudioQueryFailedError} (server fault)
 *  Returned with HTTP 502 when the graph database cannot run the query (`QueryFailed`). The message is a fixed sentence that never names the database's own error; for a query the database ran out of memory for, it advises narrowing the query, for example with fewer hops or a `LIMIT`.
 *
 * @throws {@link StudioQueryTimeoutError} (server fault)
 *  Returned with HTTP 504 when the query does not finish within 20 seconds (`QueryTimeout`).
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
 * @example List the classes of a draft
 * ```javascript
 * //
 * const input = {
 *   language: "sparql",
 *   namespaceId: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
 *   proposalId: "0f1e2d3c-4b5a-4968-8776-655443322110",
 *   query: "PREFIX owl: <http://www.w3.org/2002/07/owl#> PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#> SELECT ?c ?label WHERE { ?c a owl:Class ; rdfs:label ?label } ORDER BY ?label LIMIT 2",
 *   target: "draft"
 * };
 * const command = new RunStudioQueryCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   columns: [
 *     "c",
 *     "label"
 *   ],
 *   elapsedMs: 182,
 *   form: "SELECT",
 *   language: "sparql",
 *   revision: 10,
 *   rowCount: 2,
 *   rows: [
 *     [
 *       {
 *         type: "uri",
 *         value: "http://coa.amazon.com/namespace/a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d/ontology/induced#Medication"
 *       },
 *       {
 *         type: "literal",
 *         value: "Medication"
 *       }
 *     ],
 *     [
 *       {
 *         type: "uri",
 *         value: "http://coa.amazon.com/namespace/a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d/ontology/induced#Patient"
 *       },
 *       {
 *         type: "literal",
 *         value: "Patient"
 *       }
 *     ]
 *   ],
 *   target: "draft",
 *   truncated: false
 * }
 * *\/
 * ```
 *
 * @example A query that names its own graph is refused
 * ```javascript
 * //
 * const input = {
 *   language: "sparql",
 *   namespaceId: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
 *   proposalId: "0f1e2d3c-4b5a-4968-8776-655443322110",
 *   query: "SELECT * WHERE { GRAPH ?g { ?s ?p ?o } }",
 *   target: "draft"
 * };
 * const command = new RunStudioQueryCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* metadata only *\/ }
 * *\/
 * ```
 *
 * @example A variable-length relationship without an upper bound is refused
 * ```javascript
 * //
 * const input = {
 *   language: "cypher",
 *   namespaceId: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
 *   proposalId: "0f1e2d3c-4b5a-4968-8776-655443322110",
 *   query: "MATCH p=(a:`__Entity__a1b2c3d4e5f64a7b8c9d0e1f2__`)-[*]-(b:`__Entity__a1b2c3d4e5f64a7b8c9d0e1f2__`) RETURN p LIMIT 5",
 *   target: "lexical"
 * };
 * const command = new RunStudioQueryCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* metadata only *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class RunStudioQueryCommand extends $Command
  .classBuilder<
    RunStudioQueryCommandInput,
    RunStudioQueryCommandOutput,
    ControlPlaneServiceClientResolvedConfig,
    ServiceInputTypes,
    ServiceOutputTypes
  >()
  .ep(commonParams)
  .m(function (this: any, Command: any, cs: any, config: ControlPlaneServiceClientResolvedConfig, o: any) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
  })
  .s("ControlPlaneService", "RunStudioQuery", {})
  .n("ControlPlaneServiceClient", "RunStudioQueryCommand")
  .sc(RunStudioQuery$)
  .build() {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: RunStudioQueryInput;
      output: RunStudioQueryOutput;
    };
    sdk: {
      input: RunStudioQueryCommandInput;
      output: RunStudioQueryCommandOutput;
    };
  };
}
