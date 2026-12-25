// smithy-typescript generated code
import { getEndpointPlugin } from "@smithy/middleware-endpoint";
import { Command as $Command } from "@smithy/smithy-client";
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import type {
  DataLayerServiceClientResolvedConfig,
  ServiceInputTypes,
  ServiceOutputTypes,
} from "../DataLayerServiceClient";
import { commonParams } from "../endpoint/EndpointParameters";
import type { RunSparqlQueryInput, RunSparqlQueryOutput } from "../models/models_0";
import { RunSparqlQuery$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
export { $Command };
/**
 * @public
 *
 * The input for {@link RunSparqlQueryCommand}.
 */
export interface RunSparqlQueryCommandInput extends RunSparqlQueryInput {}
/**
 * @public
 *
 * The output of {@link RunSparqlQueryCommand}.
 */
export interface RunSparqlQueryCommandOutput extends RunSparqlQueryOutput, __MetadataBearer {}

/**
 * Run the caller's own SPARQL `SELECT` or `ASK` over the namespace's virtual
 * knowledge graph (the Ontology designer's query console). The VKG translates it to
 * SQL, the SQL firewall applies the caller's grants, and the SQL runs: at most
 * 1,000 rows within 20 seconds. The query may not name graphs (`FROM`,
 * `FROM NAMED`, `GRAPH`) or call `SERVICE`. Before the VKG translates it, the
 * classes and properties every answer of it needs are checked against the
 * namespace's graph; one inside `OPTIONAL`, `MINUS`, a `FILTER` or a subquery,
 * or in only one branch of a `UNION`, is left to the VKG.
 *
 * Errors: 400 `ValidationError` for a query the guard refuses; for one whose
 * answers need an IRI that is not a class or property of the deployed ontology,
 * or a term with no table mapping (a class no table maps, or a property deploy
 * marked unmapped), each named in the message; for any other query that no
 * table mapping matches; and for one that reads a column the source no longer
 * has although the deployed ontology version still maps it (the message names
 * the column, and its table when the SQL tells it, only for a caller who may see
 * the source schema: `viewSource` on the namespace). 400 `QueryTranslationError`
 * when the VKG cannot translate it. 403 when the caller may not query the
 * namespace or a table the SQL reads, or may not see its ontology
 * (`viewOntology`; a `data-analyst` is schema-blind). 502 when the query cannot
 * run for another reason. 503 when the namespace's VKG is not
 * running or not ready (no version is deployed, or it is reloading), so the
 * query never reached it, or when it still serves another ontology version than
 * the deployed one (it is reloading after a deploy, or its reload failed); the
 * message then names both versions. 504 `QueryTimeoutError` when it does not finish in time.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { DataLayerServiceClient, RunSparqlQueryCommand } from "@coa/data-layer-client"; // ES Modules import
 * // const { DataLayerServiceClient, RunSparqlQueryCommand } = require("@coa/data-layer-client"); // CommonJS import
 * // import type { DataLayerServiceClientConfig } from "@coa/data-layer-client";
 * const config = {}; // type is DataLayerServiceClientConfig
 * const client = new DataLayerServiceClient(config);
 * const input = { // RunSparqlQueryInput
 *   namespaceId: "STRING_VALUE", // required
 *   sparql: "STRING_VALUE", // required
 * };
 * const command = new RunSparqlQueryCommand(input);
 * const response = await client.send(command);
 * // { // RunSparqlQueryOutput
 * //   columns: [ // StringList // required
 * //     "STRING_VALUE",
 * //   ],
 * //   rows: [ // SparqlResultRowList // required
 * //     [ // SparqlResultRow
 * //       "DOCUMENT_VALUE",
 * //     ],
 * //   ],
 * //   rowCount: Number("int"), // required
 * //   truncated: true || false, // required
 * //   executedSql: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param RunSparqlQueryCommandInput - {@link RunSparqlQueryCommandInput}
 * @returns {@link RunSparqlQueryCommandOutput}
 * @see {@link RunSparqlQueryCommandInput} for command's `input` shape.
 * @see {@link RunSparqlQueryCommandOutput} for command's `response` shape.
 * @see {@link DataLayerServiceClientResolvedConfig | config} for DataLayerServiceClient's `config` shape.
 *
 * @throws {@link ValidationError} (client fault)
 *  Standard error structure. The metric operations, and any operation whose error body carries `code`, answer with
 * `X-Amzn-ErrorType` naming the shape, which a restJson1 client reads before a body `code` member: the client raises
 * the modelled type, and `code` stays the reason.
 *
 * @throws {@link AccessDeniedError} (client fault)
 *  Returned with HTTP 403 when the caller lacks permission to perform the requested operation.
 *
 * @throws {@link NamespaceNotFoundError} (client fault)
 *  Returned with HTTP 404 when the target namespace does not exist or is not
 * visible to the caller.
 *
 * @throws {@link QueryTranslationError} (client fault)
 *  Returned with HTTP 400 when a natural-language question cannot be translated
 * into an executable query against the ontology.
 *
 * @throws {@link DataSourceUnavailableError} (server fault)
 *  Returned with HTTP 502 when a backing data source cannot be reached to
 * answer the query; `dataSourceId` identifies the unavailable source.
 *
 * @throws {@link QueryTimeoutError} (server fault)
 *  Returned with HTTP 504 when a query does not finish in time. For `RunSparqlQuery` that is a query
 * that runs past its 20 second budget: narrow it. When the data layer itself stops waiting after its
 * 29 second REST budget, `error` is `rest_deadline_exceeded` and `limitMs` is that budget; the
 * request may still be completing on the server.
 *
 * @throws {@link RateLimitExceededError} (client fault)
 *  Returned with HTTP 429 when the caller exceeds the request rate limit;
 * `retryAfterSeconds` indicates how long to wait before retrying.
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
 * @throws {@link DataLayerServiceServiceException}
 * <p>Base exception class for all service exceptions from DataLayerService service.</p>
 *
 *
 * @example Query the database through the VKG
 * ```javascript
 * //
 * const input = {
 *   namespaceId: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
 *   sparql: "PREFIX : <http://coa.amazon.com/namespace/a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d/ontology/induced#> SELECT ?c ?name WHERE { ?c a :Customer ; :customer_name ?name } LIMIT 2"
 * };
 * const command = new RunSparqlQueryCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   columns: [
 *     "c",
 *     "name"
 *   ],
 *   executedSql: "SELECT v1.id AS c, v1.name AS name FROM customer v1 LIMIT 2",
 *   rowCount: 2,
 *   rows: [
 *     [
 *       "c/1001",
 *       "Acme Corp"
 *     ],
 *     [
 *       "c/1002",
 *       "Globex"
 *     ]
 *   ],
 *   truncated: false
 * }
 * *\/
 * ```
 *
 * @example A query that reads a column the source no longer has
 * ```javascript
 * //
 * const input = {
 *   namespaceId: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
 *   sparql: "PREFIX : <http://coa.amazon.com/namespace/a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d/ontology/induced#> SELECT ?c ?state WHERE { ?c a :Customer ; :customer_homeState ?state } LIMIT 2"
 * };
 * const command = new RunSparqlQueryCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* metadata only *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class RunSparqlQueryCommand extends $Command
  .classBuilder<
    RunSparqlQueryCommandInput,
    RunSparqlQueryCommandOutput,
    DataLayerServiceClientResolvedConfig,
    ServiceInputTypes,
    ServiceOutputTypes
  >()
  .ep(commonParams)
  .m(function (this: any, Command: any, cs: any, config: DataLayerServiceClientResolvedConfig, o: any) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
  })
  .s("DataLayerService", "RunSparqlQuery", {})
  .n("DataLayerServiceClient", "RunSparqlQueryCommand")
  .sc(RunSparqlQuery$)
  .build() {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: RunSparqlQueryInput;
      output: RunSparqlQueryOutput;
    };
    sdk: {
      input: RunSparqlQueryCommandInput;
      output: RunSparqlQueryCommandOutput;
    };
  };
}
