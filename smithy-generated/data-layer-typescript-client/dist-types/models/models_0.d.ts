import type { DocumentType as __DocumentType } from "@smithy/types";
import type { CitationSourceType, DimensionOperator, FallbackReason, QueryMode, QueryOutcomeCode, QueryStrategy, SqlSourceKind, TraversalDirection } from "./enums";
/**
 * One item an import would not store.
 * @public
 */
export interface ValidationLoss {
    /**
     * The item, for example `metric:gross_profit` or `field:orders.is_large`.
     * @public
     */
    object: string | undefined;
    /**
     * Where in the item, for example `expression`; empty for the whole item.
     * @public
     */
    path: string | undefined;
    /**
     * Why, for example `metric_not_stored` or `computed_field`.
     * @public
     */
    reason: string | undefined;
    /**
     * The refusal the item is given on its own.
     * @public
     */
    message: string | undefined;
}
/**
 * One error of a refused file.
 * @public
 */
export interface ValidationRefusal {
    /**
     * The RFC 6901 JSON pointer of the offending element in the file, for example `/metrics/1/fragment`.
     * @public
     */
    path: string | undefined;
    /**
     * The typed refusal code, for example `schema_validation` or `duplicate_name`.
     * @public
     */
    code: string | undefined;
    /**
     * The error, prefixed with its record and field, for example `metrics[1].sourceTable: ...`.
     * @public
     */
    message: string | undefined;
}
/**
 * One citation in the answer, referenced in `synthesizedAnswer` as
 * `[^<sourceType>:<n>]`.
 * @public
 */
export interface Citation {
    /**
     * What the citation points at.
     * @public
     */
    sourceType: CitationSourceType | undefined;
    /**
     * Identifier of the cited item, for example `sql:1`, a chunk ID or `sq2`.
     * @public
     */
    sourceId: string | undefined;
}
/**
 * One meaning of an ambiguous question.
 * @public
 */
export interface ClarificationOption {
    /**
     * Identifier of the option within its clarification.
     * @public
     */
    id: string | undefined;
    /**
     * Short text shown to the user.
     * @public
     */
    label: string | undefined;
    /**
     * The original question reworded to this meaning. A client that offers the
     * option sends this as `query` in the reply.
     * @public
     */
    query: string | undefined;
}
/**
 * A follow-up question returned instead of an answer when the question has
 * more than one meaning.
 * @public
 */
export interface Clarification {
    /**
     * Identifier the client sends back in `answersClarification.id`.
     * @public
     */
    clarificationId: string | undefined;
    /**
     * The follow-up question, for example which of two metrics was meant.
     * @public
     */
    question: string | undefined;
    /**
     * The possible meanings.
     * @public
     */
    options: ClarificationOption[] | undefined;
}
/**
 * A reply to a clarification.
 * @public
 */
export interface ClarificationAnswer {
    /**
     * The `clarificationId` being answered.
     * @public
     */
    id: string | undefined;
    /**
     * The user's own answer, when they typed one instead of choosing an option.
     * The request's `query` is then the original question.
     * @public
     */
    text?: string | undefined;
}
/**
 * A confidence score in [0, 1] for a query result, with an optional rationale
 * explaining how it was derived.
 * @public
 */
export interface ConfidenceScore {
    /**
     * Confidence score in the range [0, 1].
     * @public
     */
    score: number | undefined;
    /**
     * Explanation of how the score was derived.
     * @public
     */
    rationale?: string | undefined;
}
/**
 * A warning raised when a result row does not conform to the expected SHACL
 * shape, identifying the offending row and shape.
 * @public
 */
export interface ConformanceWarning {
    /**
     * Index of the result row that failed conformance.
     * @public
     */
    row: number | undefined;
    /**
     * Identifier of the SHACL shape that was violated.
     * @public
     */
    shape: string | undefined;
    /**
     * Human-readable description of the conformance warning.
     * @public
     */
    message: string | undefined;
    /**
     * Local name of the SHACL constraint component that was violated
     * (e.g. "MaxInclusiveConstraintComponent"). Optional technical detail
     * used to group violations by constraint kind in the trace UI; never
     * contains the offending row value.
     * @public
     */
    component?: string | undefined;
    /**
     * True when the violated value was DERIVED by a SHACL-AF `sh:rule` at
     * query time rather than asserted by a source row. Lets a consumer tell
     * "the source data is bad" from "a rule inferred a value that then failed
     * a check". Derived triples are validated and discarded — they are never
     * returned as query data. Absent/false means the value came from a row.
     * @public
     */
    derived?: boolean | undefined;
    /**
     * IRI of the entity that failed the check, set only for a validation of
     * the namespace graph (documents), where there is no result row. Absent
     * for validation of a database result.
     * @public
     */
    focusNode?: string | undefined;
    /**
     * Name of the rule, as shown on the Rules page, that the violated shape
     * belongs to. Free text written by a steward; never contains a row value.
     * Absent for rules published before shapes carried their rule's name.
     * @public
     */
    rule?: string | undefined;
}
/**
 * @public
 */
export interface DescribeSchemaInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Whether to include class properties in the response.
     * @public
     */
    includeProperties?: boolean | undefined;
    /**
     * Maximum number of classes to return.
     * @public
     */
    maxResults?: number | undefined;
}
/**
 * A property of a schema class, with its IRI, label, value range (datatype or
 * target class), and optional description.
 * @public
 */
export interface SchemaProperty {
    /**
     * IRI identifying the property.
     * @public
     */
    uri: string | undefined;
    /**
     * Human-readable label for the property.
     * @public
     */
    label: string | undefined;
    /**
     * Value range of the property (datatype or target class).
     * @public
     */
    range?: string | undefined;
    /**
     * Description of the property.
     * @public
     */
    description?: string | undefined;
}
/**
 * A class in the namespace's queryable schema, with its IRI, label, optional
 * description, properties, and parent class.
 * @public
 */
export interface SchemaClass {
    /**
     * IRI identifying the class.
     * @public
     */
    uri: string | undefined;
    /**
     * Human-readable label for the class.
     * @public
     */
    label: string | undefined;
    /**
     * Description of the class.
     * @public
     */
    description?: string | undefined;
    /**
     * Properties defined on the class.
     * @public
     */
    properties?: SchemaProperty[] | undefined;
    /**
     * IRI of the parent class, if any.
     * @public
     */
    parentClass?: string | undefined;
}
/**
 * @public
 */
export interface DescribeSchemaOutput {
    /**
     * The classes in the namespace's schema.
     * @public
     */
    classes: SchemaClass[] | undefined;
    /**
     * Version of the ontology described.
     * @public
     */
    ontologyVersion?: string | undefined;
}
/**
 * @public
 */
export interface GraphTraverseInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * IRI of the entity to start traversal from.
     * @public
     */
    startUri: string | undefined;
    /**
     * Maximum traversal depth from the starting entity. Defaults to 2.
     * Depths above 2 are accepted but currently traverse 2 hops.
     * @public
     */
    maxDepth?: number | undefined;
    /**
     * Predicate IRIs to follow. When empty, every predicate except
     * `rdf:type`, `rdfs:label` and
     * `https://ontology-workbench.local/vocab#definedBy` is followed; name
     * `definedBy` here to follow it.
     * @public
     */
    relationshipFilter?: string[] | undefined;
    /**
     * Accepted and validated, but not yet applied: traversal currently
     * follows relationships in both directions. Defaults to `both`.
     * @public
     */
    direction?: TraversalDirection | undefined;
    /**
     * Maximum number of entities to return. Defaults to 100.
     * @public
     */
    maxResults?: number | undefined;
}
/**
 * An entity (graph node) with its IRI, human-readable label, optional type, and
 * arbitrary properties.
 * @public
 */
export interface Entity {
    /**
     * IRI identifying the entity.
     * @public
     */
    uri: string | undefined;
    /**
     * Human-readable label for the entity.
     * @public
     */
    label: string | undefined;
    /**
     * Type (class IRI) of the entity, if known.
     * @public
     */
    type?: string | undefined;
    /**
     * Arbitrary key-value properties of the entity. The reserved
     * `supportingStatements` key contains a JSON-encoded string array of
     * graph-only evidence. Decode that value as JSON before reading it.
     * @public
     */
    properties?: Record<string, string> | undefined;
}
/**
 * A directed relationship between two entities, identified by source, predicate,
 * and target IRIs.
 * @public
 */
export interface Relationship {
    /**
     * IRI of the source entity.
     * @public
     */
    sourceUri: string | undefined;
    /**
     * IRI of the predicate linking source to target. A property-graph edge that
     * carries only a human-readable predicate string is given a stable,
     * tenant-scoped synthetic identifier in the `urn:coa:graph-predicate:` scheme,
     * derived from that string. Treat such a value as an opaque identity for
     * correlating edges within one namespace, not as an ontology predicate IRI.
     * @public
     */
    predicateUri: string | undefined;
    /**
     * IRI of the target entity.
     * @public
     */
    targetUri: string | undefined;
    /**
     * Human-readable label for the predicate.
     * @public
     */
    predicateLabel?: string | undefined;
}
/**
 * One step in a query's execution trace, recording what ran, its status,
 * timing, and any tool used or conformance warnings raised.
 * @public
 */
export interface TraceStep {
    /**
     * Name of the execution step.
     * @public
     */
    step: string | undefined;
    /**
     * Status of the step (e.g. success or failure).
     * @public
     */
    status: string | undefined;
    /**
     * Duration of the step in milliseconds.
     * @public
     */
    durationMs?: number | undefined;
    /**
     * Additional detail about the step.
     * @public
     */
    detail?: string | undefined;
    /**
     * A plain-language summary of the step, for example why a Tier-2 result
     * was not used. It never names a table, column, query or ontology term,
     * so it is returned to every caller, including one who can't see the
     * schema (for whom `detail` is withheld).
     * @public
     */
    message?: string | undefined;
    /**
     * Name of the tool invoked during the step, if any.
     * @public
     */
    toolUsed?: string | undefined;
    /**
     * Identifier of the parallel group this step ran in, if any.
     * @public
     */
    parallelGroup?: string | undefined;
    /**
     * Wall-clock time for the step in milliseconds.
     * @public
     */
    wallMs?: number | undefined;
    /**
     * Conformance warnings raised during the step. Capped, so a long result can
     * have flagged rows with no warning listed; flaggedRows names every one.
     * @public
     */
    conformanceWarnings?: ConformanceWarning[] | undefined;
    /**
     * On a validation step: the positions (0-based) of every result row a rule
     * flagged, apart from the capped warnings. Positions only, never values;
     * withheld from a caller who can't see the schema, as the warnings are.
     * Capped, so check flaggedRowCount.
     * @public
     */
    flaggedRows?: number[] | undefined;
    /**
     * On a validation step: how many distinct result rows were flagged. More
     * than the length of flaggedRows when that list is capped.
     * @public
     */
    flaggedRowCount?: number | undefined;
}
/**
 * @public
 */
export interface GraphTraverseOutput {
    /**
     * Entities reached during traversal.
     * @public
     */
    entities: Entity[] | undefined;
    /**
     * Relationships traversed.
     * @public
     */
    relationships: Relationship[] | undefined;
    /**
     * Step-by-step trace of the traversal.
     * @public
     */
    trace: TraceStep[] | undefined;
}
/**
 * @public
 */
export interface KBSearchInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Natural-language search query.
     * @public
     */
    query: string | undefined;
    /**
     * Maximum number of chunks to return.
     * @public
     */
    topK?: number | undefined;
    /**
     * Minimum relevance score a chunk must meet to be returned. Relevance
     * scores are non-negative; no upper bound is set because the scale
     * depends on the index's similarity metric.
     * @public
     */
    minScore?: number | undefined;
    /**
     * Not yet supported; a non-empty value is rejected with 400. Reserved
     * for restricting results to these source document identifiers. An
     * empty list is accepted and restricts nothing.
     * @public
     */
    sourceFilter?: string[] | undefined;
    /**
     * Not yet supported; a non-empty value is rejected with 400. Reserved
     * for restricting results to chunks annotated with these entities. An
     * empty list is accepted and restricts nothing.
     * @public
     */
    entityFilter?: string[] | undefined;
}
/**
 * A knowledge-base chunk that supports an answer, with its text, source
 * document provenance, and relevance score.
 * @public
 */
export interface SupportingContent {
    /**
     * Identifier of the knowledge-base chunk.
     * @public
     */
    chunkId: string | undefined;
    /**
     * Text content of the chunk.
     * @public
     */
    text: string | undefined;
    /**
     * Opaque, unique identifier of the source document the chunk came from.
     * Use this value to correlate chunks; it is not a display name.
     * @public
     */
    sourceDocumentId?: string | undefined;
    /**
     * Human-readable original file name of the source document. This value is
     * intended for display and is not guaranteed to be unique.
     * @public
     */
    sourceDocumentName?: string | undefined;
    /**
     * Relevance score of the chunk to the query.
     * @public
     */
    relevanceScore?: number | undefined;
    /**
     * Entities annotated within the chunk.
     * @public
     */
    entityAnnotations?: string[] | undefined;
}
/**
 * @public
 */
export interface KBSearchOutput {
    /**
     * Ranked supporting chunks matching the query.
     * @public
     */
    chunks: SupportingContent[] | undefined;
    /**
     * Step-by-step trace of the search.
     * @public
     */
    trace: TraceStep[] | undefined;
    /**
     * Identifier of the embedding model used for the query.
     * @public
     */
    queryEmbeddingModel?: string | undefined;
}
/**
 * A filter constraining a query to rows matching a dimension value, with an
 * optional comparison operator (defaults to equality).
 *
 * Server-side invariants NOT expressible as Smithy traits, enforced at
 * validation (a violation is a 400, see the Context Manager's InvokeRequest):
 *   - `name` must be non-blank, and is trimmed before use.
 *   - `name` is matched case-insensitively, and must be UNIQUE across the list —
 *     a mapping cannot express two values for one dimension. (`@uniqueItems`
 *     would not capture this: it compares whole structures, so two filters on
 *     the same name with different values would still pass.)
 *   - every filter must be applicable by the resolved metric; a filter the
 *     metric cannot apply fails closed rather than being dropped.
 * @public
 */
export interface DimensionFilter {
    /**
     * Name of the dimension to filter on.
     * @public
     */
    name: string | undefined;
    /**
     * Value to match for the dimension. For compatibility, the server also
     * accepts a JSON number (finite) or boolean here and binds it as a typed
     * literal; `null`, objects, and arrays are rejected.
     * @public
     */
    value: string | undefined;
    /**
     * Comparison operator to apply (defaults to equality). An empty or
     * whitespace-only string is treated as absent.
     * @public
     */
    operator?: DimensionOperator | undefined;
}
/**
 * @public
 */
export interface QueryInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Natural-language question to answer.
     * @public
     */
    query: string | undefined;
    /**
     * Whether to execute the generated query (versus translate only).
     * @public
     */
    execute?: boolean | undefined;
    /**
     * Pin resolution to a specific tier (1, 2 or 3), bypassing automatic routing.
     * @public
     */
    tierOverride?: number | undefined;
    /**
     * Execution mode: "standard" (single-shot) or "deep-reasoning" (multi-step
     * reasoning loop). Orthogonal to the tier cascade. Absent = the serve
     * deployment default. Deep reasoning is higher-recall but much slower
     * (p50 ~90s), so a caller behind a short client timeout should send
     * "standard". "agentic" is the deprecated pre-rename spelling of
     * "deep-reasoning" and is still accepted.
     * @public
     */
    mode?: QueryMode | undefined;
    /**
     * Whether the response may be a clarification instead of an answer.
     * Defaults to true. Set false for callers with no person to answer a
     * follow-up, such as benchmark runs, scheduled jobs and autonomous agents:
     * an ambiguous question is then answered with its most likely meaning,
     * and the answer says which meaning it used.
     * @public
     */
    allowClarification?: boolean | undefined;
    /**
     * Marks the request as a reply to an earlier clarification. A reply is
     * answered and never gets another clarification.
     * @public
     */
    answersClarification?: ClarificationAnswer | undefined;
    /**
     * Which Tier-2 engine answers a structured query. Absent = the serve
     * default (``nl_to_sql_first``). Orthogonal to ``mode`` — see
     * ``QueryStrategy``. Ignored when the resolved tier is not 2.
     * @public
     */
    strategy?: QueryStrategy | undefined;
    /**
     * Dimension filters to constrain the query.
     * @public
     */
    dimensions?: DimensionFilter[] | undefined;
    /**
     * Maximum time to wait for the query, in milliseconds. A caller may
     * narrow the service's own REST budget (29,000 ms) but not widen it.
     * @public
     */
    timeoutMs?: number | undefined;
    /**
     * Whether to include supporting content in the response. When false,
     * `supportingContent` and the `supportingStatements` property of each
     * `graphContext` entity are omitted; the entities and relationships are
     * still returned.
     * @public
     */
    includeSupporting?: boolean | undefined;
    /**
     * When true, include the generated SQL (`queryUsed`) and SPARQL
     * (`sparqlGenerated`) in the response for debugging and observability.
     * Defaults to false on this API; when unset or false, both fields are
     * omitted. The MCP `query` tool and the Playground default it to true.
     *
     * **Security:** these fields expose internal schema, so each is gated on
     * the right to see the schema it reveals: `queryUsed` (table and column
     * names, joins) on `viewSource`, and `sparqlGenerated` (ontology class
     * and property names) on `viewOntology`. A caller lacking a right still
     * gets a successful response, with that field omitted.
     * @public
     */
    includeDebugInfo?: boolean | undefined;
    /**
     * Maximum number of result rows to return.
     * @public
     */
    maxResults?: number | undefined;
    /**
     * When true, include `llmUsage` (provider-reported text-LLM tokens,
     * grouped by model for downstream pricing) in
     * the result. Observability only; it never changes how the query runs.
     * @public
     */
    includeLlmUsage?: boolean | undefined;
    /**
     * When true, NL-to-SPARQL (`strategy: "nl_to_sparql"`) also checks the
     * names a question uses against the labels stored in the graph source,
     * not only for an exact stored match. These checks help write the query;
     * they do not change which rows a valid query returns. Absent = the deployment
     * default; an explicit false turns the checks off. The MCP `query` tool
     * takes the same parameter.
     * @public
     */
    nameCatalog?: boolean | undefined;
    /**
     * Per-request SHACL blocking mode. When true, result rows that
     * fail conformance against the namespace's published SHACL shapes are
     * WITHHELD from the response (drop-and-log) rather than merely annotated.
     * Absent = the serve deployment default (informational/non-blocking,
     * rows never dropped).
     * @public
     */
    shaclBlocking?: boolean | undefined;
    /**
     * Per-request opt-in for the SHACL denial-explanation layer.
     * When true AND a Bedrock explain guardrail is configured server-side,
     * rows that fail conformance carry a plain-language explanation generated
     * from the SANITIZED findings only (constraint identity + message; never
     * the row's cell values). Absent/false = no explanation is generated
     * (default off). With no guardrail configured the server fails closed and
     * returns no explanation even when this is true.
     * @public
     */
    explainViolations?: boolean | undefined;
}
/**
 * A Tier-2 result that was found but not used.
 * @public
 */
export interface DroppedResult {
    /**
     * The tier that produced the result (always 2).
     * @public
     */
    tier?: number | undefined;
    /**
     * The Tier-2 engine that produced the result, for example `nl_to_sql`,
     * `nl_to_sparql`, `ontop` or `deep-reasoning`.
     * @public
     */
    strategy?: string | undefined;
    /**
     * The engine's self-reported confidence in the result.
     * @public
     */
    confidence?: number | undefined;
    /**
     * The confidence threshold the result fell below.
     * @public
     */
    threshold?: number | undefined;
    /**
     * How many rows the result had, after the `maxResults` cap.
     * @public
     */
    rowCount?: number | undefined;
    /**
     * Whether the rows were cut at the `maxResults` cap.
     * @public
     */
    truncated?: boolean | undefined;
    /**
     * The SQL behind the result. Follows the same rule as `queryUsed`: returned
     * only when `includeDebugInfo` is honoured for the caller (`viewSource`).
     * @public
     */
    queryUsed?: string | undefined;
    /**
     * The SPARQL behind the result (NL→SPARQL or Ontop). Follows the same rule
     * as `sparqlGenerated`: returned only when `includeDebugInfo` is honoured
     * for the caller (`viewOntology`).
     * @public
     */
    sparqlGenerated?: string | undefined;
}
/**
 * Graph context accompanying an answer: the entities and relationships that
 * were traversed or cited.
 * @public
 */
export interface GraphContext {
    /**
     * Entities traversed or cited for the answer. Bounded to 200 entities per
     * response; a traversal that reached more is reported through
     * `metadata.degradedSources` and the processing trace.
     * @public
     */
    entities?: Entity[] | undefined;
    /**
     * Relationships traversed or cited for the answer. Bounded to 500
     * relationships per response; a traversal that reached more is reported
     * through `metadata.degradedSources` and the processing trace. A relationship
     * the graph carries without a predicate identifier cannot be represented (see
     * `predicateUri`) and is reported the same way, so an empty list is never
     * ambiguous between "none found" and "all discarded".
     * @public
     */
    relationships?: Relationship[] | undefined;
}
/**
 * Provider-reported token totals for one exact model.
 * @public
 */
export interface LlmModelUsage {
    /**
     * Bedrock model or inference-profile id.
     * @public
     */
    modelId: string | undefined;
    /**
     * Input tokens accumulated across calls to this model.
     * @public
     */
    inputTokens: number | undefined;
    /**
     * Output tokens accumulated across calls to this model.
     * @public
     */
    outputTokens: number | undefined;
    /**
     * Largest input-token count observed for a single call to this model.
     * Downstream pricing uses this to detect unsupported long-context rates.
     * @public
     */
    maxInputTokensPerCall: number | undefined;
}
/**
 * Provider-reported text-LLM usage incurred while answering one request.
 * Model-level totals let downstream observability apply its own versioned
 * pricing without coupling Serve deployments to AWS rate changes.
 * @public
 */
export interface LlmUsageMetrics {
    /**
     * Input tokens across every accounted text-LLM call.
     * @public
     */
    inputTokens: number | undefined;
    /**
     * Output tokens across every accounted text-LLM call.
     * @public
     */
    outputTokens: number | undefined;
    /**
     * Token totals grouped by the exact model id used for each call.
     * @public
     */
    perModel: LlmModelUsage[] | undefined;
    /**
     * False when any call's usage was unknown or unfinished.
     * @public
     */
    complete: boolean | undefined;
}
/**
 * A source query behind some of the answer's rows.
 * @public
 */
export interface SqlSource {
    /**
     * Identifier referenced by rows and citations, for example `sql:1`.
     * @public
     */
    id: string | undefined;
    /**
     * How the query was produced.
     * @public
     */
    kind: SqlSourceKind | undefined;
    /**
     * The SQL or SPARQL text. Returned only when `includeDebugInfo` is honoured
     * for the caller.
     * @public
     */
    query?: string | undefined;
    /**
     * The data source the query ran against, when it ran against exactly one
     * known source (a governed metric, or a graph-source SPARQL query). Absent for
     * SQL that the writer composes across the namespace's sources.
     * @public
     */
    dataSourceId?: string | undefined;
}
/**
 * A result row tagged with the source query that produced it.
 * @public
 */
export interface StructuredRow {
    /**
     * Column values of the row.
     * @public
     */
    values: Record<string, string> | undefined;
    /**
     * The `id` of the `sqlSources` entry the row came from.
     * @public
     */
    sqlSourceId: string | undefined;
}
/**
 * The answer to one sub-question of a task plan or one part of a compound
 * question.
 * @public
 */
export interface SubAnswer {
    /**
     * Identifier of the sub-question or part.
     * @public
     */
    id: string | undefined;
    /**
     * The sub-question or part as it was asked.
     * @public
     */
    question: string | undefined;
    /**
     * The answer, or a one-line note when it could not be answered.
     * @public
     */
    answer?: string | undefined;
    /**
     * The tier that answered, when a single tier did.
     * @public
     */
    tier?: number | undefined;
    /**
     * "standard" or "deep-reasoning", as in `executionMode`.
     * @public
     */
    executionMode?: string | undefined;
    /**
     * The citations for this answer.
     * @public
     */
    citations?: Citation[] | undefined;
    /**
     * Whether this answer is incomplete or missing.
     * @public
     */
    partial?: boolean | undefined;
}
/**
 * One sub-question of a task plan.
 * @public
 */
export interface SubQuestion {
    /**
     * Identifier of the sub-question, for example `sq1`.
     * @public
     */
    id: string | undefined;
    /**
     * The sub-question as it was asked, with earlier answers filled in.
     * @public
     */
    text: string | undefined;
    /**
     * Identifiers of the sub-questions whose answers this one needs.
     * @public
     */
    dependsOn?: string[] | undefined;
}
/**
 * The sub-questions a multi-step question was split into.
 * @public
 */
export interface TaskPlan {
    /**
     * Identifier of the task, also recorded in the route log.
     * @public
     */
    taskId: string | undefined;
    /**
     * The sub-questions, in dependency order.
     * @public
     */
    subQuestions: SubQuestion[] | undefined;
}
/**
 * The top-level result of a query: the answering tier, confidence, tabular
 * rows and/or a synthesized answer, the query that ran, supporting content,
 * graph context, and an execution trace.
 * @public
 */
export interface QueryResult {
    /**
     * The answering tier that produced this result.
     * @public
     */
    tier: number | undefined;
    /**
     * A confidence score in [0, 1] for a query result, with an optional rationale
     * explaining how it was derived.
     * @public
     */
    confidence: ConfidenceScore | undefined;
    /**
     * Tabular result rows returned by the query.
     * @public
     */
    resultRows?: Record<string, string>[] | undefined;
    /**
     * Natural-language answer synthesized from the results.
     * @public
     */
    synthesizedAnswer?: string | undefined;
    /**
     * The query that was executed to produce the result.
     * @public
     */
    queryUsed?: string | undefined;
    /**
     * The SPARQL query generated for the result, if any.
     * @public
     */
    sparqlGenerated?: string | undefined;
    /**
     * Knowledge-base chunks supporting the answer.
     * @public
     */
    supportingContent?: SupportingContent[] | undefined;
    /**
     * Graph context accompanying an answer: the entities and relationships that
     * were traversed or cited.
     * @public
     */
    graphContext?: GraphContext | undefined;
    /**
     * Step-by-step execution trace of the query.
     * @public
     */
    trace: TraceStep[] | undefined;
    /**
     * Version of the ontology the query ran against.
     * @public
     */
    ontologyVersion?: string | undefined;
    /**
     * Identifiers of the data sources that contributed to the result.
     * @public
     */
    dataSources?: string[] | undefined;
    /**
     * Whether the result is partial (incomplete).
     * @public
     */
    partial?: boolean | undefined;
    /**
     * The execution mode that produced this result: "standard" or
     * "deep-reasoning". Deep Reasoning is a mode orthogonal to the tier
     * cascade, so a client labels an answer by this field rather than
     * inferring mode from `tier` (a Deep Reasoning answer resolves at tier 3
     * but is not Standard mode's Tier-3 result). Absent on responses that do
     * not set it.
     * @public
     */
    executionMode?: string | undefined;
    /**
     * Text-LLM usage for this request. Present only when the request
     * set `includeLlmUsage`.
     * @public
     */
    llmUsage?: LlmUsageMetrics | undefined;
    /**
     * Set when the router asks a follow-up instead of answering because the
     * question has more than one meaning. `synthesizedAnswer` carries the same
     * question and options as prose.
     * @public
     */
    clarification?: Clarification | undefined;
    /**
     * Set when no answer was produced for a reason other than an error:
     * `NO_ANSWERING_SOURCE` when no tier the question needs can run in the
     * namespace, `TASK_TIMEOUT` when a multi-step task ran out of time before
     * any sub-question finished.
     * @public
     */
    outcomeCode?: QueryOutcomeCode | undefined;
    /**
     * Every row the answer's figures come from (governed metric, SQL or
     * SPARQL), each tagged with the source query that produced it.
     * @public
     */
    structuredRows?: StructuredRow[] | undefined;
    /**
     * The source queries behind `structuredRows`. The `query` text follows the
     * same rule as `queryUsed`: it is returned only when `includeDebugInfo` is
     * honoured for the caller.
     * @public
     */
    sqlSources?: SqlSource[] | undefined;
    /**
     * One list of the answer's citations: `sql` for figures, `doc` for
     * document statements and `sub` for a task plan's sub-answers.
     * @public
     */
    citations?: Citation[] | undefined;
    /**
     * The plan a multi-step question was split into.
     * @public
     */
    taskPlan?: TaskPlan | undefined;
    /**
     * Each sub-question's or each part's answer, for task plans and compound
     * questions.
     * @public
     */
    subAnswers?: SubAnswer[] | undefined;
    /**
     * Sources that failed or came back empty when `partial` is true.
     * @public
     */
    degradedSources?: string[] | undefined;
    /**
     * True when a Tier-2 result was found but not used, and a later tier or
     * mode produced this answer instead. Absent when nothing was dropped.
     * @public
     */
    fallback?: boolean | undefined;
    /**
     * Why the Tier-2 result was not used. Present only when `fallback` is true.
     * @public
     */
    fallbackReason?: FallbackReason | undefined;
    /**
     * The Tier-2 result that was not used: which engine produced it, its
     * confidence and the threshold it fell below, and how many rows it had.
     * Present only when `fallback` is true. When a request drops more than one
     * result, this describes the last one; the trace records each.
     * @public
     */
    droppedResult?: DroppedResult | undefined;
}
/**
 * @public
 */
export interface QueryOutput {
    /**
     * The top-level result of a query: the answering tier, confidence, tabular
     * rows and/or a synthesized answer, the query that ran, supporting content,
     * graph context, and an execution trace.
     * @public
     */
    result: QueryResult | undefined;
    /**
     * Identifier of the request, for tracing and support.
     * @public
     */
    requestId?: string | undefined;
    /**
     * Identifier of the session the request belongs to.
     * @public
     */
    sessionId?: string | undefined;
}
/**
 * @public
 */
export interface RunSparqlQueryInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * The SPARQL query (at most 20,000 characters).
     * @public
     */
    sparql: string | undefined;
}
/**
 * @public
 */
export interface RunSparqlQueryOutput {
    /**
     * Column names; `result` for `ASK`.
     * @public
     */
    columns: string[] | undefined;
    /**
     * At most 1,000 rows of plain values, in column order.
     * @public
     */
    rows: (__DocumentType | null)[][] | undefined;
    /**
     * Rows returned.
     * @public
     */
    rowCount: number | undefined;
    /**
     * True when the query had more rows than were returned.
     * @public
     */
    truncated: boolean | undefined;
    /**
     * The SQL that ran, as the engine ran it: after the firewall, source
     * qualification and the executor's row cap, which asks for more rows than
     * are returned to tell whether there were more. Only for a caller who may
     * see the source schema (`viewSource` on the namespace), as with the SQL
     * that `includeDebugInfo` returns. Withheld when that cannot be evaluated.
     * @public
     */
    executedSql?: string | undefined;
}
/**
 * @public
 */
export interface TranslateSPARQLInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Natural-language question to translate into SPARQL.
     * @public
     */
    query: string | undefined;
}
/**
 * @public
 */
export interface TranslateSPARQLOutput {
    /**
     * The SPARQL query generated from the question. Empty (with a
     * confidence score of 0) when the question could not be translated,
     * for example when the namespace maps no ontology class the question
     * can reach; this is a successful result, not an error.
     * QueryTranslationError is returned only when translation itself fails
     * (timeout or exception).
     * @public
     */
    sparqlQuery: string | undefined;
    /**
     * A confidence score in [0, 1] for a query result, with an optional rationale
     * explaining how it was derived.
     * @public
     */
    confidence: ConfidenceScore | undefined;
    /**
     * Step-by-step trace of the translation.
     * @public
     */
    trace: TraceStep[] | undefined;
    /**
     * Version of the ontology the query was generated against.
     * @public
     */
    ontologyVersion?: string | undefined;
}
