import type { DocumentType as __DocumentType } from "@smithy/types";
import type { DatabaseEngine, ExtractionMode, GlueExecutionEngine, GroundingMode, InductionJobStatus, InductionSourceType, InductionStrategy, OntologyAuthority, PdfTextExtraction, PreprocessingIssueType, ProposalStatus, ProposalValidationJobStatus, ProposalValidationTier, QueryEngine, RescanChangeKind, RescanColumnChangeStatus, ReviewDecision, ReviewStatus, RoleScope, RuleKind, RuleStatus, ScanJobEventType, ScanTrigger, SourceScanJobStatus, SourceStatus, SourceSubType, SourceType, SparqlAuthMode, SparqlStore } from "./enums";
import type { ProposalMetadata, Rule } from "./models_0";
/**
 * @public
 */
export interface ImportRulesInput {
    /**
     * Namespace the import targets.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * S3 key returned by GetRuleUploadUrl.
     * @public
     */
    s3Key: string | undefined;
    /**
     * Optional idempotency token for safe retries.
     * @public
     */
    clientToken?: string | undefined;
}
/**
 * @public
 */
export interface ImportRulesOutput {
    /**
     * Handle of the import job.
     * @public
     */
    jobId: string | undefined;
    /**
     * Job status (completed for a synchronous import | in_progress).
     * @public
     */
    status: string | undefined;
    /**
     * Number of Rules generated as PENDING_REVIEW (synchronous case).
     * @public
     */
    importedCount?: number | undefined;
    /**
     * Non-fatal warnings raised during import.
     * @public
     */
    warnings?: string[] | undefined;
}
/**
 * @public
 */
export interface InferConstraintsInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * UUID v4 identifier.
     * @public
     */
    proposalId: string | undefined;
    /**
     * Optional idempotency token. A retry with the same token and the same
     * parameters within 24 hours returns the original job handle instead of
     * starting a second job; reusing the token with different parameters is
     * rejected with a 409.
     * @public
     */
    clientToken?: string | undefined;
}
/**
 * @public
 */
export interface InferConstraintsOutput {
    /**
     * UUID v4 identifier.
     * @public
     */
    jobId: string | undefined;
    /**
     * UUID v4 identifier.
     * @public
     */
    proposalId: string | undefined;
    /**
     * Initial job status (pending).
     * @public
     */
    status: string | undefined;
}
/**
 * @public
 */
export interface InferRulesInput {
    /**
     * Namespace whose ontology to infer Rules from.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Optional idempotency token for safe retries.
     * @public
     */
    clientToken?: string | undefined;
}
/**
 * @public
 */
export interface InferRulesOutput {
    /**
     * Handle of the started inference job.
     * @public
     */
    jobId: string | undefined;
    /**
     * Initial job status (pending).
     * @public
     */
    status: string | undefined;
}
/**
 * @public
 */
export interface ListFoundationalOntologiesInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
}
/**
 * A foundational (reference) ontology available to ground induction against,
 * identified by its key and title, with an optional description, URI, and
 * domain tags.
 * @public
 */
export interface FoundationalOntologySummary {
    /**
     * Catalog key identifying the foundational ontology.
     * @public
     */
    key: string | undefined;
    /**
     * Display title of the foundational ontology.
     * @public
     */
    title: string | undefined;
    /**
     * Short description of the ontology's scope.
     * @public
     */
    description?: string | undefined;
    /**
     * Canonical URI of the foundational ontology.
     * @public
     */
    uri?: string | undefined;
    /**
     * Domain tags categorizing the ontology.
     * @public
     */
    domainTags?: string[] | undefined;
}
/**
 * @public
 */
export interface ListFoundationalOntologiesOutput {
    /**
     * Catalog of foundational ontologies available for grounding.
     * @public
     */
    items: FoundationalOntologySummary[] | undefined;
}
/**
 * @public
 */
export interface ListInducedDatasourcesInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Pagination token from a previous response.
     * @public
     */
    nextToken?: string | undefined;
    /**
     * Maximum number of data sources to return in one page (default 1000).
     * @public
     */
    maxResults?: number | undefined;
}
/**
 * Summary of an inducted data source.
 * @public
 */
export interface InducedDatasource {
    /**
     * Data source identifier reference.
     * @public
     */
    datasourceId: string | undefined;
    /**
     * UUID v4 identifier.
     * @public
     */
    proposalId?: string | undefined;
    /**
     * Ontology ID produced for this data source.
     * @public
     */
    ontologyId?: string | undefined;
    /**
     * Human-readable label for the induction run.
     * @public
     */
    label?: string | undefined;
    /**
     * Number of tables processed during induction.
     * @public
     */
    tablesProcessed?: number | undefined;
    /**
     * Number of columns processed during induction.
     * @public
     */
    columnsProcessed?: number | undefined;
    /**
     * Number of novel classes created (not grounded to existing concepts).
     * @public
     */
    novelClassesCreated?: number | undefined;
}
/**
 * Standard pagination output
 * @public
 */
export interface ListInducedDatasourcesOutput {
    /**
     * Opaque token for fetching the next page; absent when there are no more results.
     * @public
     */
    nextToken?: string | undefined;
    /**
     * Data sources that have been successfully inducted.
     * @public
     */
    datasources: InducedDatasource[] | undefined;
}
/**
 * @public
 */
export interface ListInductionJobsInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Filter by job status. Also accepts `ingested` (the job's proposal
     * was accepted) and `cancelled`, which the service stores but this
     * enum does not list. Any other value returns 400 listing the allowed
     * values.
     * @public
     */
    status?: InductionJobStatus | undefined;
    /**
     * Pagination token from a previous response.
     * @public
     */
    nextToken?: string | undefined;
    /**
     * Maximum number of jobs to return in one page (default 50).
     * @public
     */
    maxResults?: number | undefined;
}
/**
 * Summary of an induction job (for list views).
 * @public
 */
export interface InductionJobSummary {
    /**
     * UUID v4 identifier.
     * @public
     */
    jobId: string | undefined;
    /**
     * Induction job status.
     *
     * The first group of stages (PENDING through FAILED) covers the structured
     * induction pipeline (induce_catalog). The second group covers the
     * unstructured induction pipeline stage progression
     * (querying_neptune → sampling → generating_descriptions → resolving_iris →
     * applying_rules → entailment → serializing → storing → completed | failed).
     * @public
     */
    status: InductionJobStatus | undefined;
    /**
     * Timestamp when the induction job was created.
     * @public
     */
    createdAt: Date | undefined;
    /**
     * Origin of this induction run — STRUCTURED for table-to-ontology runs,
     * UNSTRUCTURED for knowledge-graph-to-ontology runs. Items lacking this
     * attribute on read SHALL be treated as STRUCTURED for backward compatibility.
     * @public
     */
    sourceType?: InductionSourceType | undefined;
    /**
     * Number of tables processed (populated after completion).
     * @public
     */
    tablesProcessed?: number | undefined;
    /**
     * Number of novel classes created.
     * @public
     */
    novelClassesCreated?: number | undefined;
    /**
     * Error message if failed.
     * @public
     */
    error?: string | undefined;
}
/**
 * Standard pagination output
 * @public
 */
export interface ListInductionJobsOutput {
    /**
     * Opaque token for fetching the next page; absent when there are no more results.
     * @public
     */
    nextToken?: string | undefined;
    /**
     * Induction jobs matching the query.
     * @public
     */
    jobs: InductionJobSummary[] | undefined;
}
/**
 * @public
 */
export interface ListProposalsInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Filter by proposal status.
     * @public
     */
    status?: ProposalStatus | undefined;
    /**
     * Filter by target ontology ID. The server also accepts the legacy
     * spelling `ontology_id`; this one wins when both are sent.
     * @public
     */
    ontologyId?: string | undefined;
    /**
     * Filter by induction origin. `STRUCTURED` also matches proposals
     * recorded before the attribute existed.
     * @public
     */
    sourceType?: InductionSourceType | undefined;
    /**
     * Filter by proposal type (e.g. `induction`), exact match.
     * @public
     */
    proposalType?: string | undefined;
    /**
     * Pagination token from a previous response.
     * @public
     */
    nextToken?: string | undefined;
    /**
     * Maximum number of proposals to return in one page (default 50). The
     * server also accepts the legacy spelling `limit`; this one wins.
     * @public
     */
    maxResults?: number | undefined;
}
/**
 * Summary of a proposal (for list views).
 * @public
 */
export interface ProposalSummary {
    /**
     * UUID v4 identifier.
     * @public
     */
    proposalId: string | undefined;
    /**
     * Proposal status.
     *
     * ``inducing`` is the FIRST in-flight state: the induction was triggered and
     * a background worker is building the ontology. A stub proposal row is written
     * at trigger time (so the run is visible in the proposals list immediately and
     * survives a browser refresh); the same row is upserted to ``pending`` when the
     * worker finishes, or to ``failed`` if it errors. Clients poll ``ListProposals``
     * to observe the transition.
     *
     * ``accepting`` is a later in-flight state: the user submitted ``AcceptProposal``
     * and a background worker is publishing the proposal as the namespace's next
     * immutable ontology version, merged onto the newest version (a proposal open in
     * the Ontology designer is published as its draft, which becomes the whole next
     * version). Publishing changes nothing that is served. The status then flips to
     * ``accepted`` with ``publishedVersion``, or to ``accept_failed`` with
     * ``acceptError`` giving the reason. A deployment of the published version starts
     * right after the accept unless ``deploy`` was false (``autoDeployId`` with its
     * ``autoDeployStatus``, or ``autoDeployHeld`` when it could not start), and
     * ``DeployOntologyVersion`` deploys the version otherwise. A failed publish leaves
     * serving untouched, so an ``accept_failed`` proposal is re-acceptable: the client
     * may submit ``AcceptProposal`` again once the cause is resolved. Clients poll
     * ``GetProposal`` to observe the transitions.
     *
     * ``embeddings_sync`` is no longer entered. The accept pipeline before ontology
     * versions set it while the embeddings it had written became searchable; a
     * proposal still in it counts as an accept in progress.
     * @public
     */
    status: ProposalStatus | undefined;
    /**
     * Ontology ID this proposal targets.
     * @public
     */
    ontologyId: string | undefined;
    /**
     * Origin of this proposal — STRUCTURED for table-to-ontology induction,
     * UNSTRUCTURED for knowledge-graph-to-ontology induction. Items lacking
     * this attribute on read SHALL be treated as STRUCTURED for backward
     * compatibility.
     * @public
     */
    sourceType?: InductionSourceType | undefined;
    /**
     * Proposal metadata.
     * @public
     */
    metadata?: ProposalMetadata | undefined;
}
/**
 * Standard pagination output
 * @public
 */
export interface ListProposalsOutput {
    /**
     * Opaque token for fetching the next page; absent when there are no more results.
     * @public
     */
    nextToken?: string | undefined;
    /**
     * Proposals matching the query.
     * @public
     */
    proposals: ProposalSummary[] | undefined;
}
/**
 * @public
 */
export interface ListRulesInput {
    /**
     * Namespace whose Rules to list.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Optional filter by kind (value | cross_field).
     * @public
     */
    kind?: RuleKind | undefined;
    /**
     * Optional filter by status.
     * @public
     */
    status?: RuleStatus | undefined;
    /**
     * Maximum number of Rules to return in one page (1-1000).
     * @public
     */
    maxResults?: number | undefined;
    /**
     * Opaque pagination token from a previous ListRules response.
     * @public
     */
    nextToken?: string | undefined;
}
/**
 * @public
 */
export interface ListRulesOutput {
    /**
     * The Rules in this namespace (filtered if kind/status supplied).
     * @public
     */
    rules: Rule[] | undefined;
    /**
     * Pagination token for the next page, absent on the last page.
     * @public
     */
    nextToken?: string | undefined;
    /**
     * First page only: the namespace's published rule files hold rules
     * that were not published from this store (for example, by a proposal
     * accept). They are applied until the next PublishRules replaces them.
     * @public
     */
    publishedOutsideRules?: boolean | undefined;
    /**
     * First page only: the published rule files were emptied because the
     * namespace's last ontology was deleted.
     * @public
     */
    ontologyRemoved?: boolean | undefined;
}
/**
 * @public
 */
export interface LoadFoundationalOntologyInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Catalog key of the foundational ontology to load.
     * @public
     */
    key: string | undefined;
    /**
     * Optional idempotency token. A retry with the same token within 24
     * hours returns the original job handle instead of starting a second
     * load; reusing the token for a different key is rejected with a 409.
     * @public
     */
    clientToken?: string | undefined;
}
/**
 * @public
 */
export interface LoadFoundationalOntologyOutput {
    /**
     * Load status for the foundational ontology.
     * @public
     */
    status: string | undefined;
    /**
     * Ontology ID assigned to the loaded foundational ontology.
     * @public
     */
    ontologyId?: string | undefined;
    /**
     * Number of classes loaded.
     * @public
     */
    classCount?: number | undefined;
    /**
     * Number of embeddings generated.
     * @public
     */
    embeddingCount?: number | undefined;
}
/**
 * @public
 */
export interface PublishRulesInput {
    /**
     * Namespace whose ACTIVE Rules to compile and publish.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Must be true to publish when no rule would be published: no Rule is
     * ACTIVE, or every ACTIVE Rule is left out at compile (for example,
     * each targets a class the ontology no longer has). Such a publish
     * removes every rule currently applied to the namespace, including rules
     * published before the Rules page existed; without the flag it is
     * refused with a ValidationError whose `code` is `confirm_empty_required`
     * and nothing is written.
     * @public
     */
    confirmEmpty?: boolean | undefined;
    /**
     * Optional idempotency token for safe retries.
     * @public
     */
    clientToken?: string | undefined;
}
/**
 * @public
 */
export interface PublishRulesOutput {
    /**
     * Count of value Rules published (into constraints_shacl.ttl).
     * @public
     */
    constraintsPublished: number | undefined;
    /**
     * Count of cross-field Rules published (into rules_shacl.ttl).
     * @public
     */
    rulesPublished: number | undefined;
    /**
     * Non-fatal warnings raised during compile/publish.
     * @public
     */
    warnings?: string[] | undefined;
}
/**
 * @public
 */
export interface RejectProposalsInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * IDs of the proposals to reject.
     * @public
     */
    proposalIds: string[] | undefined;
    /**
     * Reason for rejecting the proposals.
     * @public
     */
    reason: string | undefined;
}
/**
 * @public
 */
export interface RejectProposalsOutput {
    /**
     * Number of proposals rejected.
     * @public
     */
    rejected: number | undefined;
}
/**
 * @public
 */
export interface RepairProposalDatatypesInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * UUID v4 identifier.
     * @public
     */
    proposalId: string | undefined;
    /**
     * When true, preview the repairs (return the change list) without
     * persisting anything or changing the proposal's status. Defaults false.
     * @public
     */
    dryRun?: boolean | undefined;
    /**
     * Required to repair (not to preview) a proposal open in the Ontology designer: the draft revision the
     * user reviewed. 409 `DraftConflict` when the draft moved on.
     * @public
     */
    expectedRevision?: number | undefined;
}
/**
 * A single datatype-token rewrite applied by RepairProposalDatatypes.
 * @public
 */
export interface DatatypeRepairChange {
    /**
     * The malformed datatype IRI that was found.
     * @public
     */
    found: string | undefined;
    /**
     * The canonical XSD datatype IRI it was rewritten to.
     * @public
     */
    canonical: string | undefined;
}
/**
 * @public
 */
export interface RepairProposalDatatypesOutput {
    /**
     * UUID v4 identifier.
     * @public
     */
    proposalId: string | undefined;
    /**
     * Number of datatype tokens rewritten (0 when already clean). On a
     * dry run this is the number that WOULD be rewritten.
     * @public
     */
    repairedCount: number | undefined;
    /**
     * The (before → after) rewrites applied (or, on a dry run, that would
     * be applied), for the preview / post-repair summary.
     * @public
     */
    changes: DatatypeRepairChange[] | undefined;
    /**
     * Echoes the request mode: true when this was a non-persisting preview.
     * @public
     */
    dryRun?: boolean | undefined;
    /**
     * The designer draft's revision after the repair; absent for a proposal not open in the designer
     * and for a dry run.
     * @public
     */
    revision?: number | undefined;
}
/**
 * Switches for one document-to-table bridge run. Every member is optional;
 * an omitted member takes the default named in its description. An unknown
 * member is rejected. The run makes one LLM call per batch of up to 25
 * columns of each table that has document evidence, plus grounding and
 * embedding calls; `maxTables` caps that one-off cost.
 * @public
 */
export interface BridgeOptions {
    /**
     * Most table classes considered in one run. Default 60.
     * @public
     */
    maxTables?: number | undefined;
    /**
     * Tables processed in parallel. Default 6.
     * @public
     */
    concurrency?: number | undefined;
    /**
     * Compute and report the plan without creating a proposal. Default false.
     * @public
     */
    dryRun?: boolean | undefined;
}
/**
 * @public
 */
export interface StartInductionInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Data source IDs to induct from. The table-based strategies
     * (`table_to_ontology`, `rigor_ontology`) need at least one; an empty
     * list is rejected with a 400. `unstructured_lexical_graph` reads the
     * lexical graph instead and accepts an empty list. `bridge_to_tables`
     * runs on an accepted ontology and ignores the list; send an empty one.
     * @public
     */
    datasourceIds: string[] | undefined;
    /**
     * URI prefix for generated ontology classes and properties. For the
     * `bridge_to_tables` strategy, the ID of the accepted ontology to
     * bridge (404 if the namespace has no such ontology).
     * @public
     */
    ontologyUriPrefix: string | undefined;
    /**
     * Human-readable label for this induction run.
     * @public
     */
    label?: string | undefined;
    /**
     * Confidence threshold for matching against existing ontologies.
     * @public
     */
    confidenceThreshold?: number | undefined;
    /**
     * Output-token cap for the ENHANCED-mode LLM grounding rerank.
     * Raise it when a reasoning model truncates its JSON answer (the
     * rerank fails loud naming this knob). Omitted → server default (1000).
     * @public
     */
    rerankMaxTokens?: number | undefined;
    /**
     * Induction strategy to use.
     * @public
     */
    strategy?: InductionStrategy | undefined;
    /**
     * Options for the `bridge_to_tables` strategy. Omitted → every
     * option takes its default. Set on another strategy it returns 400.
     * @public
     */
    bridgeOptions?: BridgeOptions | undefined;
    /**
     * Existing ontology IDs to ground against (reuse existing concepts).
     * @public
     */
    groundingOntologyIds?: string[] | undefined;
    /**
     * How aggressively to ground induced classes against existing ontologies.
     * Defaults to ENHANCED when omitted.
     * @public
     */
    groundingMode?: GroundingMode | undefined;
    /**
     * Caller-selected lexical sources are not supported. A Neptune Analytics
     * graph ARN or graph id returns HTTP 422 with ``detail.code`` set to
     * ``UNSUPPORTED_SOURCE``; the ``neptune-db`` sentinel names the
     * deployment-configured lexical source, the same as omitting the field.
     *
     * @deprecated (since 2026-10-01) Caller-selected lexical sources are not supported; omit this field.
     * @public
     */
    graphArn?: string | undefined;
    /**
     * Optional idempotency token. A retry with the same token and the same
     * parameters within 24 hours returns the original result instead of creating
     * a duplicate; reusing the token with different parameters is rejected with
     * ConflictError (409).
     * @public
     */
    clientToken?: string | undefined;
}
/**
 * @public
 */
export interface StartInductionOutput {
    /**
     * Unique job identifier for tracking progress.
     * @public
     */
    jobId: string | undefined;
}
/**
 * @public
 */
export interface UpdateProposalInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * UUID v4 identifier.
     * @public
     */
    proposalId: string | undefined;
    /**
     * Revised OWL ontology in Turtle format.
     * @public
     */
    ontologyTurtle?: string | undefined;
    /**
     * Revised R2RML mappings in Turtle format.
     * @public
     */
    r2rmlTurtle?: string | undefined;
    /**
     * Class-level grounding choices keyed by the match's
     * sourceTableIdentity, or by its bare sourceTable when that name is
     * unique in the proposal. A bare sourceTable that several class-level
     * matches share is rejected with ConflictError and nothing is saved.
     * Values must be one of the candidates returned with the proposal.
     * Grounding choices cannot be combined with Turtle/R2RML edits in the
     * same request.
     * @public
     */
    groundingOverrides?: Record<string, string> | undefined;
    /**
     * Source tables whose grounding should be cleared so they remain
     * novel, keyed like groundingOverrides. Kept separate from
     * groundingOverrides because OpenAPI map values cannot faithfully
     * preserve Smithy sparse-map nulls.
     * @public
     */
    novelTables?: string[] | undefined;
    /**
     * Set true when the revised OWL ontology was uploaded directly to S3
     * via a presigned PUT (see GetProposalUploadUrls) instead of being sent
     * inline in `ontologyTurtle` — for large proposals exceeding the API
     * payload cap. Defaults to false (inline).
     * @public
     */
    ontologyUploaded?: boolean | undefined;
    /**
     * Set true when the revised R2RML was uploaded via presigned PUT
     * instead of inline `r2rmlTurtle`. Defaults to false (inline).
     * @public
     */
    r2rmlUploaded?: boolean | undefined;
    /**
     * Immutable revision returned by GetProposalUploadUrls. Required when
     * either uploaded flag is true so an upload cannot overwrite the
     * proposal's currently active artifacts before validation succeeds.
     * @public
     */
    uploadRevisionId?: string | undefined;
    /**
     * Reviewed ConstraintConfig to persist on the proposal (steward edits to
     * the constraint/rule review list). Stored on the proposal artifact and
     * compiled to the published SHACL artifacts on ACCEPT — this is the
     * Steward-review-only gate: persisting here does NOT enforce anything.
     * @public
     */
    constraint_config?: __DocumentType | undefined;
    /**
     * Steward-authored SHACL-AF rules Turtle (`sh:sparql` and/or `sh:rule`)
     * persisted alongside `constraint_config` and appended to the published
     * rules artifact on ACCEPT. Parse-validated on preview.
     *
     * TARGETS `rules_shacl.ttl`. Independent of `custom_turtle` below —
     * the two pastes are stored as sibling keys and compiled to SEPARATE
     * published artifacts; neither leaks into the other.
     * @public
     */
    custom_rules_turtle?: string | undefined;
    /**
     * Steward-authored SHACL *constraint* shapes Turtle (`sh:property` /
     * `sh:datatype` / `sh:minCount` …) persisted alongside
     * `constraint_config` and appended to the published CONSTRAINTS
     * artifact on ACCEPT. Parse-validated before append, so a malformed
     * paste is rejected at authoring time rather than breaking shape
     * loading at query time.
     *
     * TARGETS `constraints_shacl.ttl` — the sibling of
     * `custom_rules_turtle`. Use this box for value constraints and that
     * one for inference rules / SPARQL-based checks.
     * @public
     */
    custom_turtle?: string | undefined;
}
/**
 * @public
 */
export interface UpdateProposalOutput {
    /**
     * UUID v4 identifier.
     * @public
     */
    proposalId: string | undefined;
    /**
     * Proposal status.
     *
     * ``inducing`` is the FIRST in-flight state: the induction was triggered and
     * a background worker is building the ontology. A stub proposal row is written
     * at trigger time (so the run is visible in the proposals list immediately and
     * survives a browser refresh); the same row is upserted to ``pending`` when the
     * worker finishes, or to ``failed`` if it errors. Clients poll ``ListProposals``
     * to observe the transition.
     *
     * ``accepting`` is a later in-flight state: the user submitted ``AcceptProposal``
     * and a background worker is publishing the proposal as the namespace's next
     * immutable ontology version, merged onto the newest version (a proposal open in
     * the Ontology designer is published as its draft, which becomes the whole next
     * version). Publishing changes nothing that is served. The status then flips to
     * ``accepted`` with ``publishedVersion``, or to ``accept_failed`` with
     * ``acceptError`` giving the reason. A deployment of the published version starts
     * right after the accept unless ``deploy`` was false (``autoDeployId`` with its
     * ``autoDeployStatus``, or ``autoDeployHeld`` when it could not start), and
     * ``DeployOntologyVersion`` deploys the version otherwise. A failed publish leaves
     * serving untouched, so an ``accept_failed`` proposal is re-acceptable: the client
     * may submit ``AcceptProposal`` again once the cause is resolved. Clients poll
     * ``GetProposal`` to observe the transitions.
     *
     * ``embeddings_sync`` is no longer entered. The accept pipeline before ontology
     * versions set it while the embeddings it had written became searchable; a
     * proposal still in it counts as an accept in progress.
     * @public
     */
    status: ProposalStatus | undefined;
}
/**
 * @public
 */
export interface UpdateRuleInput {
    /**
     * Namespace that owns the Rule.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Identifier of the Rule to update.
     * @public
     */
    ruleId: string | undefined;
    /**
     * New name (unchanged if omitted).
     * @public
     */
    name?: string | undefined;
    /**
     * New status — enabling (ACTIVE) is how an inferred/imported Rule is reviewed.
     * @public
     */
    status?: RuleStatus | undefined;
    /**
     * New target class URI (unchanged if omitted).
     * @public
     */
    classUri?: string | undefined;
    /**
     * New target property (unchanged if omitted).
     * @public
     */
    property?: string | undefined;
    /**
     * New description (unchanged if omitted).
     * @public
     */
    description?: string | undefined;
    /**
     * Per-kind spec fields, merged over the stored spec: a key sent here
     * replaces that key, and a key left out keeps its stored value
     * (unchanged if omitted).
     * @public
     */
    spec?: __DocumentType | undefined;
    /**
     * New raw SHACL Turtle (unchanged if omitted).
     * @public
     */
    turtle?: string | undefined;
    /**
     * The `updatedAt` of the Rule as the caller loaded it. When given and the
     * stored Rule has changed since, the update is refused with a
     * ConflictError (409) and nothing is saved; reload the Rule and apply the
     * edit again. When omitted the update applies to the stored Rule.
     * @public
     */
    expectedUpdatedAt?: string | undefined;
}
/**
 * @public
 */
export interface UpdateRuleOutput {
    /**
     * The updated Rule.
     * @public
     */
    rule: Rule | undefined;
    /**
     * Non-fatal validation warnings raised during the update.
     * @public
     */
    warnings?: string[] | undefined;
}
/**
 * @public
 */
export interface ValidateProposalInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * UUID v4 identifier.
     * @public
     */
    proposalId: string | undefined;
    /**
     * Validator tiers to run (defaults to all three tiers if omitted).
     * @public
     */
    tiers?: ProposalValidationTier[] | undefined;
    /**
     * Optional SHACL shapes Turtle for tier-1 SHACL validation.
     * @public
     */
    shaclShapesTurtle?: string | undefined;
    /**
     * Optional competency questions. Tier 3 does not evaluate them: it lists each one
     * back as an info finding (CQ_NOT_EVALUATED).
     * @public
     */
    competencyQuestions?: string[] | undefined;
    /**
     * Optional idempotency token. A retry with the same token and the same
     * parameters within 24 hours returns the original job handle instead of
     * starting a second validation job; reusing the token with different
     * parameters is rejected with a 409.
     * @public
     */
    clientToken?: string | undefined;
}
/**
 * @public
 */
export interface ValidateProposalOutput {
    /**
     * UUID v4 identifier.
     * @public
     */
    jobId: string | undefined;
    /**
     * UUID v4 identifier.
     * @public
     */
    proposalId: string | undefined;
    /**
     * Status of a proposal validation job.
     * @public
     */
    status: ProposalValidationJobStatus | undefined;
    /**
     * Timestamp when the validation job was created.
     * @public
     */
    createdAt: string | undefined;
}
/**
 * @public
 */
export interface GetNamespaceRoleInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Unique identifier of the role to retrieve.
     * @public
     */
    roleId: string | undefined;
}
/**
 * Full detail of a role, including its Cedar authorization policy.
 * @public
 */
export interface RoleDetail {
    /**
     * Unique identifier of the role.
     * @public
     */
    roleId: string | undefined;
    /**
     * Human-readable role name (lowercase alphanumeric and hyphens).
     * @public
     */
    name: string | undefined;
    /**
     * Role description.
     * @public
     */
    description?: string | undefined;
    /**
     * Scope at which a role applies: platform-wide or within a single namespace.
     * @public
     */
    scope: RoleScope | undefined;
    /**
     * Whether this is a built-in role (true) or a custom role (false).
     * @public
     */
    isBuiltIn: boolean | undefined;
    /**
     * The Cedar policy document defining the role's permissions.
     * @public
     */
    cedarPolicy?: string | undefined;
}
/**
 * Output containing the requested role's detail.
 * @public
 */
export interface GetNamespaceRoleOutput {
    /**
     * Full detail of a role, including its Cedar authorization policy.
     * @public
     */
    role: RoleDetail | undefined;
}
/**
 * @public
 */
export interface ListNamespaceRolesInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
}
/**
 * Summary view of a role, returned in role listings.
 * @public
 */
export interface RoleSummary {
    /**
     * Unique identifier of the role.
     * @public
     */
    roleId: string | undefined;
    /**
     * Human-readable role name (lowercase alphanumeric and hyphens).
     * @public
     */
    name: string | undefined;
    /**
     * Role description.
     * @public
     */
    description?: string | undefined;
    /**
     * Scope at which a role applies: platform-wide or within a single namespace.
     * @public
     */
    scope: RoleScope | undefined;
    /**
     * Whether this is a built-in role (true) or a custom role (false).
     * @public
     */
    isBuiltIn: boolean | undefined;
}
/**
 * Output containing the list of roles within a namespace.
 * @public
 */
export interface ListNamespaceRolesOutput {
    /**
     * The roles available within the namespace.
     * @public
     */
    roles: RoleSummary[] | undefined;
}
/**
 * @public
 */
export interface ListPlatformRolesInput {
}
/**
 * Output containing the list of platform-scoped roles.
 * @public
 */
export interface ListPlatformRolesOutput {
    /**
     * The platform-scoped roles.
     * @public
     */
    roles: RoleSummary[] | undefined;
}
/**
 * @public
 */
export interface ApproveSourceInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Identifier of the source to approve.
     * @public
     */
    sourceId: string | undefined;
}
/**
 * @public
 */
export interface ApproveSourceOutput {
    /**
     * Identifier of the source being approved.
     * @public
     */
    sourceId: string | undefined;
    /**
     * Unified lifecycle status for all source types.
     * @public
     */
    status: SourceStatus | undefined;
}
/**
 * Custom Athena Query Federation connector configuration — the
 * CUSTOM_CONNECTOR sub-type. The connector is a Lambda the customer authors
 * and deploys in their own account, which this service registers as a
 * Lambda-backed Athena data catalog in its own account; both discovery and
 * serve-time queries run through Athena against that catalog.
 *
 * Unlike GlueConfiguration there is no Glue database behind the source, so
 * there is no catalogId and no cross-account IAM role to assume: the customer
 * grants access on the connector Lambda's own resource policy instead. There
 * is also no region member — the connector must live in this deployment's
 * region (see connectorFunctionArn).
 * @public
 */
export interface CustomConnectorConfiguration {
    /**
     * ARN of the connector Lambda. ONE Lambda serves both metadata and record
     * requests — what Athena calls a composite handler. The ARN's region must
     * equal this deployment's own region, because Athena can only invoke a
     * data-source connector co-located with the query.
     *
     * Athena also accepts a split metadata/record PAIR of Lambdas, which this
     * member was once one half of. The pair is deliberately not modelled: the
     * reference connector and the CDK template customers are given both deploy a
     * single composite Lambda, so a second ARN asked every customer to reason
     * about a distinction almost none of them would make — and an ARN placed in
     * the wrong one of two adjacent members fails at query time rather than at
     * onboarding. Restoring it is purely additive (one optional member, plus the
     * record-function catalog parameter) if a customer ever needs the split form.
     * @public
     */
    connectorFunctionArn: string | undefined;
    /**
     * The single database inside the connector's catalog that this source
     * exposes. Exactly one database is resolved per source, so a connector
     * serving several databases is onboarded once per database.
     * @public
     */
    databaseName: string | undefined;
    /**
     * Include-filter applied to table names within databaseName. Omit to
     * discover every table.
     * @public
     */
    tableFilter?: string | undefined;
    /**
     * Exclude-filter applied to table names within databaseName, evaluated
     * after tableFilter.
     * @public
     */
    tableExcludeFilter?: string | undefined;
}
/**
 * Databricks SQL Warehouse source — the DATABRICKS_SQL_WAREHOUSE sub-type.
 * Discovery and queries both run through Athena against a connector Lambda this
 * service deploys, which resolves this configuration from the Athena catalog
 * name it is invoked under. Nothing here is deployed by the customer.
 *
 * Its own shape rather than an extra DatabaseEngine on JdbcConfiguration, whose
 * @required `host`/`port` have no meaning for a warehouse addressed by an HTTP
 * path and which has no place for the Unity Catalog catalog.
 * @public
 */
export interface DatabricksSqlWarehouseConfiguration {
    /**
     * Databricks workspace host, e.g. `dbc-a1b2345c-d6e7.cloud.databricks.com`.
     * A PrivateLink-only workspace is not reachable: the connector runs outside
     * any customer VPC.
     * @public
     */
    workspaceHostname: string | undefined;
    /**
     * SQL Warehouse HTTP path. The Databricks analogue of a port.
     * @public
     */
    httpPath: string | undefined;
    /**
     * Unity Catalog catalog pinned for this source. Lowercased at registration:
     * `information_schema` stores identifiers lowercase.
     * @public
     */
    databricksCatalog: string | undefined;
    /**
     * Unity Catalog schema this source exposes. Exactly one per source — the same
     * one-database-per-source model GlueConfiguration and
     * CustomConnectorConfiguration use. Lowercased at registration.
     * @public
     */
    databaseName: string | undefined;
    /**
     * Secret holding \{"token": ...\} for a personal access token, or
     * \{"client_id": ..., "client_secret": ...\} for OAuth machine-to-machine. The
     * shape selects the auth mode, so a customer cannot declare one mode and
     * store the other. Reachable only through crossAccountRoleArn, so its ACCOUNT
     * is unconstrained; it must be readable by that role and live in the
     * deployment region (Athena does not support cross-Region federated queries).
     *
     * Note an AWS constraint this service can neither impose nor relax: a secret
     * in a different account from the role must be encrypted with a
     * CUSTOMER-MANAGED key, because `aws/secretsmanager` cannot be shared across
     * accounts by any policy.
     * @public
     */
    credentialSecretArn: string | undefined;
    /**
     * Customer-owned IAM role the connector assumes to read
     * credentialSecretArn. Same member name, type and meaning as on
     * JdbcConfiguration and GlueConfiguration, and @required here rather than
     * optional: the connector holds no Secrets Manager permission of its own, so
     * there is no direct-read fallback.
     *
     * Its trust policy must name the connector role and condition on
     * NamespaceDetail$datasourceExternalId; its permission policy grants
     * GetSecretValue on that one secret, plus kms:Decrypt if the secret uses a
     * customer-managed key.
     *
     * The role MUST be named \{RESOURCE_PREFIX\}datasource-access-*, because this
     * deployment's assume grant is scoped to that prefix, so registration rejects
     * any other name explicitly rather than letting it fail as an opaque
     * AccessDenied at first scan. Its ACCOUNT is unconstrained.
     *
     * There is no externalId member: a caller-supplied ExternalId is the
     * vulnerability it was meant to close, so the value is derived from the
     * namespace.
     * @public
     */
    crossAccountRoleArn: string | undefined;
    /**
     * Include-filter applied to table names within databaseName. Omit to
     * discover every table.
     * @public
     */
    tableFilter?: string | undefined;
    /**
     * Exclude-filter applied to table names within databaseName, evaluated
     * after tableFilter.
     * @public
     */
    tableExcludeFilter?: string | undefined;
}
/**
 * Glue Data Catalog database connection configuration.
 * @public
 */
export interface GlueConfiguration {
    /**
     * Glue Data Catalog id: a 12-digit AWS account id (the account's root
     * catalog) or a nested catalog id of the form `account:catalogName`
     * (federated / S3 Tables / Redshift-backed / cross-account catalogs).
     * @public
     */
    catalogId: string | undefined;
    /**
     * AWS region identifier.
     * @public
     */
    region: string | undefined;
    /**
     * Database name.
     * @public
     */
    databaseName: string | undefined;
    /**
     * Passed to Glue `GetTables` as its native `Expression` (a regular
     * expression) — the one filter that is not a glob.
     * @public
     */
    tableFilter?: string | undefined;
    /**
     * Tables matching this glob filter are excluded.
     * @public
     */
    tableExcludeFilter?: string | undefined;
    /**
     * IAM role ARN for cross-account access.
     * @public
     */
    crossAccountRoleArn?: string | undefined;
    /**
     * IGNORED. The ExternalId presented on the cross-account assume is derived
     * from the namespace (`NamespaceDetail$datasourceExternalId`) and is no
     * longer accepted from the request: a caller-chosen value would hand back
     * control of what binds the assume to its namespace. Sources onboarded
     * before this change keep the value already stored on their record.
     *
     * @deprecated (since 2026-08-28) Ignored. Condition the role's trust policy on NamespaceDetail$datasourceExternalId instead.
     * @public
     */
    externalId?: string | undefined;
    /**
     * Nested Athena/Glue catalog name when the database lives in a federated or
     * other non-root catalog. When set, the source is queried as
     * `AwsDataCatalog.<athenaDataCatalogName>.<databaseName>.<table>`; when
     * omitted, as `AwsDataCatalog.<databaseName>.<table>`.
     * @public
     */
    athenaDataCatalogName?: string | undefined;
    /**
     * Execution engine for this Glue/Iceberg source's serve-time queries.
     * Defaults to ATHENA when omitted. Set REDSHIFT to route queries through
     * Amazon Redshift Serverless (`awsdatacatalog` auto-mount); requires
     * `redshiftWorkgroup` to be set.
     * @public
     */
    executionEngine?: GlueExecutionEngine | undefined;
    /**
     * Redshift Serverless workgroup used to execute queries when
     * `executionEngine` is REDSHIFT. Ignored (and unnecessary) for ATHENA.
     * @public
     */
    redshiftWorkgroup?: string | undefined;
}
/**
 * JDBC database connection configuration.
 * @public
 */
export interface JdbcConfiguration {
    /**
     * Database engine type for JDBC connections.
     * @public
     */
    engine: DatabaseEngine | undefined;
    /**
     * Database hostname or endpoint.
     * @public
     */
    host: string | undefined;
    /**
     * Database port number.
     * @public
     */
    port: number | undefined;
    /**
     * Database name.
     * @public
     */
    databaseName: string | undefined;
    /**
     * Only schemas matching this glob filter are discovered.
     * @public
     */
    schemaFilter?: string | undefined;
    /**
     * Schemas matching this glob filter are excluded, IN ADDITION TO the
     * engine's system schemas (e.g. `pg_catalog`, `information_schema`), which
     * are always excluded.
     * @public
     */
    schemaExcludeFilter?: string | undefined;
    /**
     * Schema/table filter: one or more shell globs, separated by `|` or `,`, each
     * matched against the WHOLE name. `*` matches any characters, `?` one
     * character, `[abc]` one of a set. Examples: `sales_*`, `public|analytics`,
     * `constructor*,results`. Not a regular expression — `^`, `$` and `.*` are
     * matched literally. The one exception is a Glue Data Catalog source's
     * `tableFilter`, which is passed to Glue as its native expression syntax.
     * @public
     */
    tableFilter?: string | undefined;
    /**
     * Schema/table filter: one or more shell globs, separated by `|` or `,`, each
     * matched against the WHOLE name. `*` matches any characters, `?` one
     * character, `[abc]` one of a set. Examples: `sales_*`, `public|analytics`,
     * `constructor*,results`. Not a regular expression — `^`, `$` and `.*` are
     * matched literally. The one exception is a Glue Data Catalog source's
     * `tableFilter`, which is passed to Glue as its native expression syntax.
     * @public
     */
    tableExcludeFilter?: string | undefined;
    /**
     * Secrets Manager ARN for database credentials.
     * @public
     */
    credentialSecretArn?: string | undefined;
    /**
     * IAM role ARN for cross-account access.
     * @public
     */
    crossAccountRoleArn?: string | undefined;
    /**
     * IGNORED. The ExternalId presented on the cross-account assume is derived
     * from the namespace (`NamespaceDetail$datasourceExternalId`) and is no
     * longer accepted from the request: a caller-chosen value would hand back
     * control of what binds the assume to its namespace. Sources onboarded
     * before this change keep the value already stored on their record.
     *
     * @deprecated (since 2026-08-28) Ignored. Condition the role's trust policy on NamespaceDetail$datasourceExternalId instead.
     * @public
     */
    externalId?: string | undefined;
    /**
     * Snowflake only: the virtual warehouse used to run INFORMATION_SCHEMA
     * queries during discovery (Snowflake requires an active warehouse).
     * @public
     */
    warehouse?: string | undefined;
    /**
     * Snowflake only: optional Snowflake RBAC role name to assume for the
     * session (a Snowflake construct — not an AWS IAM role; see crossAccountRoleArn).
     * @public
     */
    role?: string | undefined;
}
/**
 * What the source owner declares about one predicate.
 * @public
 */
export interface SparqlPredicateDeclaration {
    /**
     * At most one value per subject.
     * @public
     */
    functional?: boolean | undefined;
    /**
     * At most one subject per value.
     * @public
     */
    inverseFunctional?: boolean | undefined;
    /**
     * Its values are IRIs.
     * @public
     */
    iriValued?: boolean | undefined;
    /**
     * The literal datatypes (IRIs) its values may have.
     * @public
     */
    datatypes?: string[] | undefined;
}
/**
 * RDF/SPARQL graph source configuration — the RDF_SPARQL sub-type. Instance
 * data (A-Box) lives natively as triples in a SPARQL store and is answered at
 * serve time by NL→SPARQL executed directly against `dataEndpoint` (no Glue
 * catalog, no VKG/SQL). There is no schema discovery: the ontology (T-Box) is
 * imported separately and points its classes at this source by name.
 *
 * Registration only verifies the endpoint is reachable (no scan). Persisted as
 * the source `configuration` blob; serve and the verify Lambda both read it.
 * Cross-field rules enforced server-side: `store = neptune` requires
 * `authMode = sigv4` and forbids `credentialSecretArn`.
 * @public
 */
export interface SparqlConfiguration {
    /**
     * SPARQL engine. Defaults to `neptune` when omitted.
     * @public
     */
    store?: SparqlStore | undefined;
    /**
     * SPARQL endpoint for the A-Box (instance data) that serve executes against.
     * @public
     */
    dataEndpoint: string | undefined;
    /**
     * AWS region for SigV4 signing. Defaults to the deployment region.
     * @public
     */
    region?: string | undefined;
    /**
     * Endpoint port. Defaults to 8182 (Neptune).
     * @public
     */
    port?: number | undefined;
    /**
     * Named graph holding the A-Box. When set, generated queries are confined
     * to it; when absent, the store's default graph is queried.
     * @public
     */
    dataNamedGraph?: string | undefined;
    /**
     * Authentication mode. Defaults to `sigv4`.
     * @public
     */
    authMode?: SparqlAuthMode | undefined;
    /**
     * Credential for non-SigV4 auth modes. Rejected for `neptune`.
     * @public
     */
    credentialSecretArn?: string | undefined;
    /**
     * Trusted declarations about predicates (for example that a dimension is functional), keyed by
     * predicate IRI.
     * @public
     */
    predicatePolicy?: Record<string, SparqlPredicateDeclaration> | undefined;
}
/**
 * Database source creation fields.
 * Exactly one of glueConfiguration, jdbcConfiguration, customConnectorConfiguration,
 * databricksSqlWarehouseConfiguration or sparqlConfiguration must be provided — it
 * selects the sub-type.
 * @public
 */
export interface CreateDatabaseSourceInput {
    /**
     * Human-readable display name. Allows spaces and punctuation. 1–128 chars.
     * @public
     */
    name: string | undefined;
    /**
     * Glue Data Catalog config. Required for GLUE_DATABASE sub-type.
     * @public
     */
    glueConfiguration?: GlueConfiguration | undefined;
    /**
     * JDBC connection config. Required for JDBC_DATABASE sub-type.
     * @public
     */
    jdbcConfiguration?: JdbcConfiguration | undefined;
    /**
     * Custom Athena federation connector config. Required for the
     * CUSTOM_CONNECTOR sub-type.
     * @public
     */
    customConnectorConfiguration?: CustomConnectorConfiguration | undefined;
    /**
     * Databricks SQL Warehouse config. Required for the
     * DATABRICKS_SQL_WAREHOUSE sub-type.
     * @public
     */
    databricksSqlWarehouseConfiguration?: DatabricksSqlWarehouseConfiguration | undefined;
    /**
     * RDF/SPARQL graph store config. Required for the RDF_SPARQL sub-type.
     * Registration verifies reachability only; enrichment does not apply.
     * @public
     */
    sparqlConfiguration?: SparqlConfiguration | undefined;
    /**
     * Enable AI-powered business metadata enrichment (descriptions,
     * synonyms, glossary terms, tags). Defaults to true. When false the
     * scan pipeline skips the enrichment step and the source transitions
     * directly from SCANNING to PENDING_REVIEW with discovered technical
     * metadata only.
     * @public
     */
    metadataEnrichmentEnabled?: boolean | undefined;
}
/**
 * Optional ontology that guides unstructured (DOCUMENTS) extraction. When set,
 * the kg-build task downloads the referenced Turtle and passes it to graphrag's
 * ExtractionConfig(ontology=...), steering (align) or constraining (strict) the
 * entity/relationship types emitted. Coexists with preferredEntityClassifications
 * and inferEntityClassifications: an explicit preferred list still wins, and
 * corpus inference (when enabled) runs in extend rather than replace mode so it
 * does not discard the ontology's seeded classes — graphrag only rejects
 * combining an ontology with replace-mode inference.
 * @public
 */
export interface OntologyGuide {
    /**
     * Key of the ontology Turtle (.ttl) the user supplied for this source,
     * under this namespace's own upload prefix (what GetDocumentUploadUrls
     * produces) — i.e. "\{namespaceId\}/raw/\{uploadId\}/\{filename\}". Rejected
     * with 400 if it names another namespace's prefix or a full s3:// URI;
     * kg-build downloads it at ingest and hands it to graphrag.
     * @public
     */
    ontologyS3Uri: string | undefined;
    /**
     * How much authority the ontology has over extraction. Defaults to "align"
     * when omitted.
     * @public
     */
    authority?: OntologyAuthority | undefined;
}
/**
 * Configuration for document extraction behaviour.
 * @public
 */
export interface ExtractionConfig {
    /**
     * Extraction mode — mirrors ExtractionMode in constants.py.
     * @public
     */
    extractionMode?: ExtractionMode | undefined;
    /**
     * How PDF page content becomes text. Defaults to `EMBEDDED_TEXT`.
     *
     * The model used for `VISION_LLM` is set by the deployment, not per source.
     * Bedrock checks access to it when ingestion first invokes it, not at deploy
     * time.
     * @public
     */
    pdfTextExtraction?: PdfTextExtraction | undefined;
    /**
     * Whether to use Bedrock batch inference for extraction.
     * @public
     */
    useBatchInference?: boolean | undefined;
    /**
     * Whether to version extracted documents.
     * @public
     */
    enableVersioning?: boolean | undefined;
    /**
     * Whether to extract propositions from chunks.
     * @public
     */
    enablePropositionExtraction?: boolean | undefined;
    /**
     * Explicit entity-class vocabulary handed to the extraction LLM. When
     * non-empty, overrides both graphrag's hardcoded news/finance defaults
     * AND the corpus-inferred fallback — the exact labels supplied here are
     * the ones the extractor uses to type entities. Case-sensitive, spaced
     * (e.g. "Policy", "Claim", "Loss Ratio"). Leave empty to fall back to
     * inferEntityClassifications.
     * @public
     */
    preferredEntityClassifications?: string[] | undefined;
    /**
     * Whether to derive the entity-class vocabulary from this corpus at ingest
     * start rather than inheriting graphrag's hardcoded news/finance defaults
     * ("Company", "Sports Team", "Creative Work", …). Ignored when
     * preferredEntityClassifications is set. Defaults to true.
     * @public
     */
    inferEntityClassifications?: boolean | undefined;
    /**
     * Explicit TOPIC vocabulary handed to the extraction LLM. Topics are the
     * thematic groupings chunks are assigned to — they become ``__Topic__``
     * nodes and are later induced as ``skos:Concept`` — as distinct from
     * preferredEntityClassifications, which types the entities themselves
     * (``__Entity__.class``, induced as ``owl:Class``).
     *
     * The extractor prefers a listed topic when one matches the content in
     * meaning and specificity, and invents a name otherwise, so this is a
     * steer rather than a closed set. Case-sensitive, spaces allowed
     * (e.g. "Black Tie Gala", "Everyday Elegance").
     *
     * Leave empty (the default) to let the extractor name every topic from the
     * chunk text. There is deliberately no ``inferTopics`` flag: the toolkit
     * has no topic equivalent of the entity-classification inference pass, so
     * an empty list already *is* "let the model decide".
     * @public
     */
    preferredTopics?: string[] | undefined;
    /**
     * Whether to route every PDF through Amazon Textract's AnalyzeDocument
     * with TABLES feature (instead of unstructured.partition_pdf strategy=
     * "fast", which does not detect tables). Preserves row/column structure
     * through preprocessing so a statistical table survives as facts, not
     * prose. Costs materially more per page than DetectDocumentText; leave
     * off for prose-dominant corpora. Defaults to false.
     * @public
     */
    enableTableExtraction?: boolean | undefined;
    /**
     * Chunk size (in tokens) for the SentenceSplitter that splits staged
     * documents into extraction/embedding units. Larger values keep more
     * context (a full table row + header, a full policy clause) in one
     * chunk. **`0` means "use the graphrag-toolkit default (256)"** — the
     * sentinel that survives the state-machine → ECS env-var pipe without
     * a special-cased missing-field state. Set a positive value (e.g. 1024
     * for dense/tabular corpora) to override.
     * @public
     */
    chunkSize?: number | undefined;
    /**
     * Overlap (in tokens) between consecutive chunks. **`0` means "use the
     * graphrag-toolkit default (25)"**. Ignored unless chunkSize > 0.
     * @public
     */
    chunkOverlap?: number | undefined;
    /**
     * Whether to delete previous document versions on re-ingest.
     * @public
     */
    deletePrevVersions?: boolean | undefined;
    /**
     * Bedrock inference profile or foundation model ARN.
     * @public
     */
    bedrockModelArn?: string | undefined;
    /**
     * Optional ontology-guided extraction (T0). Absent means no ontology
     * guidance and extraction behaves exactly as before. See OntologyGuide.
     * @public
     */
    ontologyGuide?: OntologyGuide | undefined;
}
/**
 * Document source creation fields.
 * For S3 sources: provide sourceBucketArn (and optionally s3Prefixes, roleArn).
 * For upload sources: provide uploadId from GetSourceUploadUrls; the ingest
 * prefix is derived server-side as \{namespaceId\}/raw/\{uploadId\}/ and any
 * caller-supplied s3Prefixes is ignored.
 * @public
 */
export interface CreateDocumentSourceInput {
    /**
     * Human-readable display name. Allows spaces and punctuation. 1–128 chars.
     * @public
     */
    name: string | undefined;
    /**
     * S3 key prefixes to ingest. Used only for the S3 sub-type, where they
     * point into the caller-owned sourceBucketArn. Ignored for upload sources,
     * whose prefix is derived server-side from uploadId.
     * @public
     */
    s3Prefixes?: string[] | undefined;
    /**
     * Server-issued upload session identifier returned by GetSourceUploadUrls.
     * Required for the upload sub-type; the ingest prefix is reconstructed as
     * \{namespaceId\}/raw/\{uploadId\}/ so a caller cannot redirect ingestion at
     * another namespace's objects.
     * @public
     */
    uploadId?: string | undefined;
    /**
     * ARN of the S3 bucket. Required for S3 sub-type.
     * @public
     */
    sourceBucketArn?: string | undefined;
    /**
     * IAM role for cross-account S3 access.
     * @public
     */
    roleArn?: string | undefined;
    /**
     * Configuration for document extraction behaviour.
     * @public
     */
    extractionConfig?: ExtractionConfig | undefined;
}
/**
 * Top-level create request. Exactly one of databaseSource or documentSource
 * must be set, matching the sourceType discriminator.
 * @public
 */
export interface CreateSourceInput {
    /**
     * Top-level category of a unified source.
     * @public
     */
    sourceType: SourceType | undefined;
    /**
     * Required when sourceType = DATABASE.
     * @public
     */
    databaseSource?: CreateDatabaseSourceInput | undefined;
    /**
     * Required when sourceType = DOCUMENTS.
     * @public
     */
    documentSource?: CreateDocumentSourceInput | undefined;
    /**
     * Optional idempotency token. A retry with the same token and the same
     * parameters within 24 hours returns the original result instead of creating
     * a duplicate; reusing the token with different parameters is rejected with
     * ConflictError (409).
     * @public
     */
    clientToken?: string | undefined;
}
/**
 * @public
 */
export interface CreateSourceOperationInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Top-level create request. Exactly one of databaseSource or documentSource
     * must be set, matching the sourceType discriminator.
     * @public
     */
    body: CreateSourceInput | undefined;
}
/**
 * Create source response.
 * @public
 */
export interface CreateSourceOutput {
    /**
     * Unique identifier of the newly created source.
     * @public
     */
    sourceId: string | undefined;
    /**
     * Unified lifecycle status for all source types.
     * @public
     */
    status: SourceStatus | undefined;
    /**
     * Identifier of the scan job started for the source, if any.
     * @public
     */
    scanJobId?: string | undefined;
    /**
     * Timestamp when the source was created.
     * @public
     */
    createdAt: Date | undefined;
}
/**
 * @public
 */
export interface CreateSourceOperationOutput {
    /**
     * Create source response.
     * @public
     */
    body: CreateSourceOutput | undefined;
}
/**
 * @public
 */
export interface DeleteSourceInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Identifier of the source to delete.
     * @public
     */
    sourceId: string | undefined;
}
/**
 * @public
 */
export interface DeleteSourceOutput {
    /**
     * Identifier of the deleted source.
     * @public
     */
    sourceId?: string | undefined;
    /**
     * Unified lifecycle status for all source types.
     * @public
     */
    status?: SourceStatus | undefined;
}
/**
 * @public
 */
export interface GetSourceOperationInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Identifier of the source to fetch.
     * @public
     */
    sourceId: string | undefined;
}
/**
 * Event-driven rescan configuration for a DATABASE source. When enabled (Glue
 * sources only), upstream Glue Data Catalog changes to the source's database
 * automatically trigger an EVENT-trigger rescan; the schema-diff keeps it
 * non-destructive and repeated events are coalesced.
 * @public
 */
export interface EventRescanConfig {
    /**
     * Whether event-driven rescans are currently active.
     * @public
     */
    enabled: boolean | undefined;
}
/**
 * A recurring rescan cadence for a DATABASE source, backed by an EventBridge
 * schedule. When enabled, the source is automatically re-scanned on the given
 * cadence (a SCHEDULED-trigger rescan); the schema-diff keeps it
 * non-destructive.
 * @public
 */
export interface RescanSchedule {
    /**
     * Whether the recurring rescan is currently active.
     * @public
     */
    enabled: boolean | undefined;
    /**
     * EventBridge schedule expression, e.g. "rate(1 day)" or
     * "cron(0 3 * * ? *)". Required when enabled.
     * @public
     */
    scheduleExpression?: string | undefined;
    /**
     * IANA timezone the cron expression is evaluated in (e.g.
     * "America/New_York"). Defaults to UTC when omitted.
     * @public
     */
    timezone?: string | undefined;
}
/**
 * Type-specific detail for DATABASE sources.
 * @public
 */
export interface DatabaseSourceDetail {
    /**
     * Glue Data Catalog database connection configuration.
     * @public
     */
    glueConfiguration?: GlueConfiguration | undefined;
    /**
     * JDBC database connection configuration.
     * @public
     */
    jdbcConfiguration?: JdbcConfiguration | undefined;
    /**
     * Populated for the CUSTOM_CONNECTOR sub-type; absent otherwise.
     * @public
     */
    customConnectorConfiguration?: CustomConnectorConfiguration | undefined;
    /**
     * Populated for the DATABRICKS_SQL_WAREHOUSE sub-type; absent otherwise.
     * @public
     */
    databricksSqlWarehouseConfiguration?: DatabricksSqlWarehouseConfiguration | undefined;
    /**
     * Populated for the RDF_SPARQL sub-type; absent otherwise.
     * @public
     */
    sparqlConfiguration?: SparqlConfiguration | undefined;
    /**
     * Whether AI-powered business metadata enrichment runs for this source.
     * Set at creation time and persisted with the source record. When false
     * the scan pipeline skips the enrichment step and the source transitions
     * from SCANNING straight to PENDING_REVIEW.
     * @public
     */
    metadataEnrichmentEnabled?: boolean | undefined;
    /**
     * Preferred execution engine for single-source queries against this source.
     * Read-only and system-set at creation: `JDBC` for direct (low-latency)
     * execution, set only for engines with an implemented direct dialect
     * (PostgreSQL/Redshift today); otherwise `ATHENA` (native Glue, and JDBC
     * engines without a direct path yet). The consumption layer overrides this
     * to Athena for any query spanning multiple sources.
     * @public
     */
    queryEngine?: QueryEngine | undefined;
    /**
     * Number of tables discovered in the most recent scan.
     * @public
     */
    tablesDiscovered?: number | undefined;
    /**
     * Number of tables with reviewStatus=APPROVED.
     * @public
     */
    tablesApproved?: number | undefined;
    /**
     * Identifier of the most recent scan job.
     * @public
     */
    lastScanJobId?: string | undefined;
    /**
     * Timestamp of the most recent scan.
     * @public
     */
    lastScanAt?: Date | undefined;
    /**
     * Name of the Glue Connection that backs Athena federated queries
     * for this data source. Read-only and system-managed: populated
     * only for JDBC sub-types (PostgreSQL, MySQL, Redshift, Oracle, SQL
     * Server, Snowflake) on first scan and removed when the source is
     * deleted. Null for S3/Iceberg-backed Glue databases — those are
     * queried via Athena's native AwsDataCatalog.
     *
     * To query the source via Athena, pair this with the namespace's
     * `athenaWorkgroupName` and the `athenaDataCatalogName` below. See
     * the Athena Queryability section of `packages/sources/README.md`
     * for examples.
     * @public
     */
    glueConnectionName?: string | undefined;
    /**
     * Name of the Athena data catalog registered for this source. Read-only
     * and system-managed, derived from `\{resource-prefix\}ds_\{sourceId\}`. Null
     * for S3/Iceberg-backed Glue databases, which are queried through Athena's
     * native `AwsDataCatalog`.
     *
     * The addressing differs by sub-type, because the two catalogs are not the
     * same kind of object:
     *
     * - JDBC sub-types: a managed Glue federated catalog, NESTED under
     *   `AwsDataCatalog`, and equal to `glueConnectionName`. Query it as
     *   `AwsDataCatalog.<athenaDataCatalogName>.<schema>.<table>`.
     * - CUSTOM_CONNECTOR: a LAMBDA-type Athena catalog bound to the customer's
     *   connector Lambda. It is a TOP-LEVEL catalog, not nested, so query it as
     *   `<athenaDataCatalogName>.<databaseName>.<table>`.
     * - DATABRICKS_SQL_WAREHOUSE: also a TOP-LEVEL LAMBDA-type catalog, addressed
     *   the same way, but bound to the ONE connector Lambda this deployment
     *   operates — every such catalog in the environment shares that handler ARN,
     *   and the catalog name is what selects the source's workspace and
     *   credential. `databaseName` is the Unity Catalog schema.
     *
     * Run the query inside the namespace's Athena workgroup (see
     * NamespaceDetail.athenaWorkgroupName).
     * @public
     */
    athenaDataCatalogName?: string | undefined;
    /**
     * Recurring rescan schedule for this source, if configured. Absent when no
     * schedule has been set.
     * @public
     */
    rescanSchedule?: RescanSchedule | undefined;
    /**
     * Event-driven rescan configuration for this source, if configured. Absent
     * when event-driven rescans have never been set.
     * @public
     */
    eventRescan?: EventRescanConfig | undefined;
}
/**
 * A single file-level preprocessing issue recorded during ingestion.
 * @public
 */
export interface PreprocessingIssue {
    /**
     * Name of the file the issue applies to.
     * @public
     */
    filename: string | undefined;
    /**
     * Type of per-file preprocessing issue.
     * @public
     */
    type: PreprocessingIssueType | undefined;
    /**
     * Human-readable explanation of the issue.
     * @public
     */
    reason: string | undefined;
}
/**
 * Type-specific detail for DOCUMENTS sources.
 * @public
 */
export interface DocumentSourceDetail {
    /**
     * S3 key prefixes ingested for this source.
     * @public
     */
    s3Prefixes?: string[] | undefined;
    /**
     * S3 bucket ARN. Format: arn:aws:s3:::\{bucket-name\}
     * @public
     */
    sourceBucketArn?: string | undefined;
    /**
     * IAM role ARN for cross-account access.
     * @public
     */
    roleArn?: string | undefined;
    /**
     * Configuration for document extraction behaviour.
     * @public
     */
    extractionConfig?: ExtractionConfig | undefined;
    /**
     * Ingestion run this source currently owns: run 1 at create, a new run
     * on each rescan. A client that acts on a running ingestion sends this
     * value back so that the request cannot apply to a later run.
     * @public
     */
    currentRunId?: string | undefined;
    /**
     * Per-source ingestion generation, 1 at create and incremented by each
     * rescan. Paired with currentRunId to identify one run exactly.
     * @public
     */
    ingestionGeneration?: number | undefined;
    /**
     * Total number of files considered for ingestion.
     * @public
     */
    filesTotal?: number | undefined;
    /**
     * Number of files skipped during preprocessing or dropped by content screening.
     * @public
     */
    filesSkipped?: number | undefined;
    /**
     * Number of files that errored during preprocessing.
     * @public
     */
    filesErrored?: number | undefined;
    /**
     * Error message if processing failed.
     * @public
     */
    errorMessage?: string | undefined;
    /**
     * Per-file preprocessing issues recorded during ingestion.
     * @public
     */
    preprocessingIssues?: PreprocessingIssue[] | undefined;
    /**
     * Distinct source documents opened for chunk extraction by the KG build,
     * read from the per-source metrics record (PK=METRICS#\{ns\}, SK=KGBUILD#\{ds\}).
     * Null until the KG build has run and written metrics.
     * @public
     */
    documentsProcessed?: number | undefined;
    /**
     * Count of LLM extraction prompts run on chunks (topic + proposition each
     * fire once per chunk, so this is ~= extractors x chunks; NOT distinct).
     * Null until the KG build has run.
     * @public
     */
    chunksLLM?: number | undefined;
    /**
     * Distinct chunks whose embeddings were written to the OSS chunk vector
     * index. Bounded by the true chunk count. Null until the KG build has run.
     * @public
     */
    chunksEmbed?: number | undefined;
    /**
     * Distinct chunk nodes inserted into the Neptune graph. Bounded by the true
     * chunk count. Null until the KG build has run.
     * @public
     */
    chunksGraph?: number | undefined;
}
/**
 * Full source record returned by GetSource.
 * Uses sourceType as a discriminator — branch on it to access type-specific detail:
 *   DATABASE  → databaseDetails is populated; documentDetails is absent.
 *   DOCUMENTS → documentDetails is populated; databaseDetails is absent.
 * @public
 */
export interface GetSourceOutput {
    /**
     * Unique source identifier.
     * @public
     */
    sourceId: string | undefined;
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Display name of the source.
     * @public
     */
    name: string | undefined;
    /**
     * Top-level category of a unified source.
     * @public
     */
    sourceType: SourceType | undefined;
    /**
     * Specific connector sub-type within a source category.
     * @public
     */
    sourceSubType: SourceSubType | undefined;
    /**
     * Unified lifecycle status for all source types.
     * @public
     */
    status: SourceStatus | undefined;
    /**
     * Timestamp when the source was created.
     * @public
     */
    createdAt: Date | undefined;
    /**
     * Timestamp when the source was last updated.
     * @public
     */
    updatedAt?: Date | undefined;
    /**
     * Populated when sourceType = DATABASE. Absent for DOCUMENTS sources.
     * @public
     */
    databaseDetails?: DatabaseSourceDetail | undefined;
    /**
     * Populated when sourceType = DOCUMENTS. Absent for DATABASE sources.
     * @public
     */
    documentDetails?: DocumentSourceDetail | undefined;
}
/**
 * @public
 */
export interface GetSourceOperationOutput {
    /**
     * Full source record returned by GetSource.
     * Uses sourceType as a discriminator — branch on it to access type-specific detail:
     *   DATABASE  → databaseDetails is populated; documentDetails is absent.
     *   DOCUMENTS → documentDetails is populated; databaseDetails is absent.
     * @public
     */
    body: GetSourceOutput | undefined;
}
/**
 * @public
 */
export interface GetSourceScanJobInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Identifier of the source the scan job belongs to.
     * @public
     */
    sourceId: string | undefined;
    /**
     * Identifier of the scan job to fetch.
     * @public
     */
    jobId: string | undefined;
}
/**
 * @public
 */
export interface GetSourceScanJobOutput {
    /**
     * Unique scan job identifier.
     * @public
     */
    jobId: string | undefined;
    /**
     * Identifier of the source scanned.
     * @public
     */
    sourceId: string | undefined;
    /**
     * Status of a database scan job execution.
     * @public
     */
    status: SourceScanJobStatus | undefined;
    /**
     * Number of tables discovered by the scan.
     * @public
     */
    tablesDiscovered?: number | undefined;
    /**
     * Tables processed so far, counting both unchanged-on-inspection and
     * enriched. Published as the job advances, so it lags by a few seconds.
     * @public
     */
    tablesProcessed?: number | undefined;
    /**
     * Denominator for `tablesProcessed`. Falls back to the previous scan's
     * table count until this scan's discovery has finished enumerating.
     * @public
     */
    tablesTotal?: number | undefined;
    /**
     * Number of tables added since the previous scan.
     * @public
     */
    tablesAdded?: number | undefined;
    /**
     * Number of tables removed since the previous scan.
     * @public
     */
    tablesRemoved?: number | undefined;
    /**
     * Number of tables modified since the previous scan.
     * @public
     */
    tablesModified?: number | undefined;
    /**
     * Timestamp when the scan job started.
     * @public
     */
    startedAt: Date | undefined;
    /**
     * Timestamp when the scan job completed.
     * @public
     */
    completedAt?: Date | undefined;
    /**
     * Error message if the scan job failed.
     * @public
     */
    errorMessage?: string | undefined;
    /**
     * Number of tables the scan listed but could not read.
     *
     * Absent when none failed, rather than zero, so it can be used directly to
     * filter for degraded scans. A non-zero value means the scan SUCCEEDED but
     * is incomplete: those tables carry no columns, no comments, and no declared
     * keys, and AI enrichment will have generated descriptions over the gap — so
     * a reviewer must not read the result as complete. Only connectors that read
     * each table separately can report this; one that returns a table's schema in
     * the same call that lists it cannot partially fail.
     * @public
     */
    tablesFailed?: number | undefined;
    /**
     * The unreadable tables as `database.table`, capped in length.
     *
     * A signal for diagnosis, not an inventory — `tablesFailed` is the exact
     * figure and this list may be shorter than it.
     * @public
     */
    failedTables?: string[] | undefined;
    /**
     * Warnings about the source's filters, absent when none. Set when a filter
     * that looks like a regular expression matched nothing — filters are globs,
     * so the scan succeeded without the intended filtering.
     * @public
     */
    filterWarnings?: string[] | undefined;
}
/**
 * @public
 */
export interface GetSourceTableInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Identifier of the source containing the table.
     * @public
     */
    sourceId: string | undefined;
    /**
     * Identifier of the table to fetch.
     * @public
     */
    tableId: string | undefined;
}
/**
 * Business-facing metadata for a table or column returned in responses:
 * description, synonyms, glossary terms, tags, enrichment source, review
 * status, and AI-inference confidence.
 * @public
 */
export interface BusinessMetadataOutput {
    /**
     * Human-readable description of the table or column.
     * @public
     */
    description?: string | undefined;
    /**
     * Alternative names or aliases.
     * @public
     */
    synonyms?: string[] | undefined;
    /**
     * Associated business glossary terms.
     * @public
     */
    glossaryTerms?: string[] | undefined;
    /**
     * Free-form classification tags.
     * @public
     */
    tags?: string[] | undefined;
    /**
     * Origin of this metadata (e.g. AI-inferred, steward-specified, catalog-existing).
     * @public
     */
    enrichmentSource?: string | undefined;
    /**
     * Review status for enriched metadata.
     * @public
     */
    reviewStatus?: ReviewStatus | undefined;
    /**
     * AI-inference confidence (0.0-1.0) for AI-generated metadata; absent or 0
     * for steward-specified or catalog-existing metadata.
     * @public
     */
    confidence?: number | undefined;
}
/**
 * Metadata describing a single column of a source table: its name, data type,
 * nullability, partition-key flag, description, business metadata, and any
 * sampled distinct values.
 * @public
 */
export interface ColumnMetadata {
    /**
     * Column name.
     * @public
     */
    name: string | undefined;
    /**
     * Column data type (source-native type string).
     * @public
     */
    dataType: string | undefined;
    /**
     * Whether the column permits null values.
     * @public
     */
    nullable?: boolean | undefined;
    /**
     * Whether the column is a partition key.
     * @public
     */
    isPartitionKey?: boolean | undefined;
    /**
     * Human-readable description of the column.
     * @public
     */
    description?: string | undefined;
    /**
     * Business-facing metadata for a table or column returned in responses:
     * description, synonyms, glossary terms, tags, enrichment source, review
     * status, and AI-inference confidence.
     * @public
     */
    businessMetadata?: BusinessMetadataOutput | undefined;
    /**
     * Sampled distinct values for low-cardinality categorical columns
     * (capped, best-effort). Empty for high-cardinality, non-string, or
     * unsampled columns. Used by the serve NL→SQL layer to hint the LLM
     * with correct enum literals for WHERE clauses, and shown in the UI.
     * @public
     */
    distinctValues?: string[] | undefined;
    /**
     * True when a re-scan found this column removed from the source; it is
     * deleted on approve unless the steward keeps it. Absent/false otherwise.
     * @public
     */
    pendingDeletion?: boolean | undefined;
}
/**
 * A foreign-key relationship reported for a table: the local column and the
 * target table/column it references, with the source and inference confidence.
 * @public
 */
export interface ForeignKeyOutput {
    /**
     * Local column holding the foreign-key reference.
     * @public
     */
    column?: string | undefined;
    /**
     * Referenced table.
     * @public
     */
    targetTable?: string | undefined;
    /**
     * Referenced column in the target table.
     * @public
     */
    targetColumn?: string | undefined;
    /**
     * Origin of the key (e.g. discovered vs. steward-specified).
     * @public
     */
    source?: string | undefined;
    /**
     * Inference confidence (0.0-1.0) for AI-inferred keys.
     * @public
     */
    confidence?: number | undefined;
    /**
     * Steward review state for an inferred relationship (#1088): PENDING_REVIEW,
     * APPROVED, or REJECTED. Empty for authoritative keys (deterministic/steward)
     * and keys predating review. Only APPROVED/authoritative keys reach the ontology.
     * @public
     */
    reviewStatus?: string | undefined;
    /**
     * Datasource id of the target table when the relationship crosses a source
     * boundary (#1088). Empty for a within-source key.
     * @public
     */
    targetDatasourceId?: string | undefined;
    /**
     * Human-readable note of what an inferred relationship was inferred from,
     * shown to the steward at review time (#1088).
     * @public
     */
    provenance?: string | undefined;
}
/**
 * The primary-key definition reported for a table: its key columns plus the
 * source (e.g. discovered vs. steward-specified) and inference confidence.
 * @public
 */
export interface PrimaryKeyOutput {
    /**
     * Ordered column names composing the primary key.
     * @public
     */
    columns?: string[] | undefined;
    /**
     * Origin of the key (e.g. discovered vs. steward-specified).
     * @public
     */
    source?: string | undefined;
    /**
     * Inference confidence (0.0-1.0) for AI-inferred keys.
     * @public
     */
    confidence?: number | undefined;
}
/**
 * One source-owned field that a re-scan changed vs. the last approved scan,
 * carrying both the old and new values for the steward's before/after view.
 * @public
 */
export interface RescanFieldChange {
    /**
     * Field name (e.g. "description", "data_type", "primary_key").
     * @public
     */
    field: string | undefined;
    /**
     * Which category of change this is.
     * @public
     */
    kind: RescanChangeKind | undefined;
    /**
     * Value at the last approved scan.
     * @public
     */
    old?: string | undefined;
    /**
     * Value the latest re-scan discovered.
     * @public
     */
    new?: string | undefined;
}
/**
 * A column a re-scan added, removed, or modified, with its changed fields.
 * @public
 */
export interface RescanColumnChange {
    /**
     * Column name.
     * @public
     */
    name: string | undefined;
    /**
     * Whether the column was added, removed, or modified.
     * @public
     */
    status: RescanColumnChangeStatus | undefined;
    /**
     * Changed source-owned fields (populated for MODIFIED).
     * @public
     */
    fields?: RescanFieldChange[] | undefined;
}
/**
 * The old-vs-new breakdown of what a re-scan changed for a table, so a Data
 * Steward can compare against the last approved scan before approving. Present
 * only while the source is in RESCAN_REVIEW and this table actually changed.
 * @public
 */
export interface RescanTableDiff {
    /**
     * Changed table-level source-owned fields (description, keys, format, ...).
     * @public
     */
    tableFields?: RescanFieldChange[] | undefined;
    /**
     * Per-column added / removed / modified breakdown.
     * @public
     */
    columns?: RescanColumnChange[] | undefined;
}
/**
 * Technical metadata for a table: column count, partition keys, storage
 * format, and physical location.
 * @public
 */
export interface TechnicalMetadataOutput {
    /**
     * Number of columns in the table.
     * @public
     */
    columnCount?: number | undefined;
    /**
     * Names of the table's partition-key columns.
     * @public
     */
    partitionKeys?: string[] | undefined;
    /**
     * Storage/serialization format.
     * @public
     */
    format?: string | undefined;
    /**
     * Physical storage location (e.g. S3 URI).
     * @public
     */
    location?: string | undefined;
}
/**
 * @public
 */
export interface GetSourceTableOutput {
    /**
     * Unique table identifier (database.table format).
     * @public
     */
    tableId: string | undefined;
    /**
     * Table name.
     * @public
     */
    name: string | undefined;
    /**
     * Database the table belongs to.
     * @public
     */
    database: string | undefined;
    /**
     * Review status for enriched metadata.
     * @public
     */
    reviewStatus: ReviewStatus | undefined;
    /**
     * Metadata for every column in the table.
     * @public
     */
    columns: ColumnMetadata[] | undefined;
    /**
     * Business-facing metadata for a table or column returned in responses:
     * description, synonyms, glossary terms, tags, enrichment source, review
     * status, and AI-inference confidence.
     * @public
     */
    businessMetadata?: BusinessMetadataOutput | undefined;
    /**
     * The primary-key definition reported for a table: its key columns plus the
     * source (e.g. discovered vs. steward-specified) and inference confidence.
     * @public
     */
    primaryKey?: PrimaryKeyOutput | undefined;
    /**
     * Foreign-key relationships reported for the table.
     * @public
     */
    foreignKeys?: ForeignKeyOutput[] | undefined;
    /**
     * Technical metadata for a table: column count, partition keys, storage
     * format, and physical location.
     * @public
     */
    technicalMetadata?: TechnicalMetadataOutput | undefined;
    /**
     * True when a re-scan found this table removed from the source; it is
     * deleted on approve unless the steward keeps it. Absent/false otherwise.
     * @public
     */
    pendingDeletion?: boolean | undefined;
    /**
     * Old-vs-new breakdown of what the current re-scan changed for this table,
     * for the steward's before/after review. Present only while the source is
     * in RESCAN_REVIEW and this table changed; absent otherwise.
     * @public
     */
    rescanDiff?: RescanTableDiff | undefined;
    /**
     * True when the current re-scan discovered this table for the first time
     * (it did not exist in the last approved scan). It therefore has no
     * old-vs-new diff — the whole table is new. Absent/false otherwise.
     * @public
     */
    added?: boolean | undefined;
    /**
     * Human-readable warning that the table cannot be queried through the
     * source's execution engine, even though it was discovered. Set on
     * Athena-federated sources (Snowflake, Oracle, and other JDBC engines that
     * serve through Athena) when the table name or a column name contains a
     * character Athena federation cannot address. Derived at read time; not
     * persisted. Absent when the table is fully addressable.
     * @public
     */
    queryWarning?: string | undefined;
}
/**
 * A single file to upload, identified by filename and MIME content type.
 * @public
 */
export interface UploadFileRequest {
    /**
     * Name of the file to upload.
     * @public
     */
    filename: string | undefined;
    /**
     * MIME content type of the file.
     * @public
     */
    contentType: string | undefined;
}
/**
 * @public
 */
export interface GetSourceUploadUrlsInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Files to generate pre-signed upload URLs for.
     * @public
     */
    files: UploadFileRequest[] | undefined;
}
/**
 * A pre-signed S3 PUT URL for a single file.
 * @public
 */
export interface UploadUrl {
    /**
     * Name of the file this URL is for.
     * @public
     */
    filename: string | undefined;
    /**
     * Pre-signed S3 PUT URL for uploading the file.
     * @public
     */
    uploadUrl: string | undefined;
}
/**
 * @public
 */
export interface GetSourceUploadUrlsOutput {
    /**
     * UUID v4 identifier.
     * @public
     */
    uploadId: string | undefined;
    /**
     * Relative S3 key prefix — no leading slash, no ".." traversal, no s3:// URI.
     * Examples: "documents/", "data/reports/2024/"
     * @public
     */
    s3Prefix: string | undefined;
    /**
     * Pre-signed S3 PUT URLs, one per requested file.
     * @public
     */
    uploadUrls: UploadUrl[] | undefined;
    /**
     * Seconds until the generated URLs expire.
     * @public
     */
    expiresIn: number | undefined;
}
/**
 * @public
 */
export interface KeepRescanRemovalInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Identifier of the source containing the flagged table.
     * @public
     */
    sourceId: string | undefined;
    /**
     * Table identifier (database.table format).
     * @public
     */
    tableId: string | undefined;
    /**
     * If set, keep only this removed column of the table. Omit to keep the
     * whole removed table.
     * @public
     */
    columnName?: string | undefined;
}
/**
 * @public
 */
export interface KeepRescanRemovalOutput {
    /**
     * Identifier of the table the kept item belongs to.
     * @public
     */
    tableId: string | undefined;
    /**
     * The kept column, echoed back only when keeping a single column.
     * @public
     */
    columnName?: string | undefined;
    /**
     * The item's removal state after the keep. Always false — the item is
     * no longer pending deletion.
     * @public
     */
    pendingDeletion: boolean | undefined;
}
/**
 * @public
 */
export interface ListSourcesInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Filter by source type (DATABASE or DOCUMENTS).
     * @public
     */
    sourceType?: SourceType | undefined;
    /**
     * Pagination token from a previous response.
     * @public
     */
    nextToken?: string | undefined;
    /**
     * Maximum number of items to return per page.
     * @public
     */
    maxResults?: number | undefined;
}
/**
 * Summary representation of a unified source (used in list responses).
 * Contains only the fields common to all source types.
 * @public
 */
export interface SourceSummary {
    /**
     * Unique source identifier.
     * @public
     */
    sourceId: string | undefined;
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Display name of the source.
     * @public
     */
    name: string | undefined;
    /**
     * Top-level category of a unified source.
     * @public
     */
    sourceType: SourceType | undefined;
    /**
     * Specific connector sub-type within a source category.
     * @public
     */
    sourceSubType: SourceSubType | undefined;
    /**
     * Unified lifecycle status for all source types.
     * @public
     */
    status: SourceStatus | undefined;
    /**
     * Timestamp when the source was created.
     * @public
     */
    createdAt: Date | undefined;
    /**
     * Timestamp when the source was last updated.
     * @public
     */
    updatedAt?: Date | undefined;
    /**
     * Number of tables discovered in the most recent scan (DATABASE sources only).
     * @public
     */
    tablesDiscovered?: number | undefined;
}
/**
 * Standard pagination output
 * @public
 */
export interface ListSourcesOutput {
    /**
     * Opaque token for fetching the next page; absent when there are no more results.
     * @public
     */
    nextToken?: string | undefined;
    /**
     * Page of source summaries.
     * @public
     */
    items: SourceSummary[] | undefined;
}
/**
 * @public
 */
export interface ListSourceScanJobsInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Identifier of the source whose history to list.
     * @public
     */
    sourceId: string | undefined;
    /**
     * Pagination token from a previous response.
     * @public
     */
    nextToken?: string | undefined;
    /**
     * Maximum number of entries to return per page. Defaults to 1000, so a
     * caller that does not follow `nextToken` still sees the whole history
     * of all but the busiest sources.
     * @public
     */
    maxResults?: number | undefined;
}
/**
 * One row in a source's scan history.
 * @public
 */
export interface ScanJobEntry {
    /**
     * When the entry occurred (scan start, or the moment the review resolved).
     * @public
     */
    at: Date | undefined;
    /**
     * Whether this row is a scan or a review event. Absent on legacy scan-job
     * rows written before review events existed — treat a missing value as SCAN.
     * @public
     */
    eventType?: ScanJobEventType | undefined;
    /**
     * Status of the row. For a SCAN this is the scan-job status
     * (IN_PROGRESS/DISCOVERING/ENRICHING/COMPLETED/FAILED/CANCELLED); for a
     * REVIEW it is the terminal source status the decision produced
     * (e.g. APPROVED, REJECTED, APPROVAL_FAILED). Free-form because the two
     * event kinds draw from different status vocabularies.
     * @public
     */
    status?: string | undefined;
    /**
     * For a SCAN row: whether it was a full or incremental (re-scan) run.
     * @public
     */
    scanType?: string | undefined;
    /**
     * What triggered a SCAN row: the first scan on connect, a user-initiated
     * re-scan, or an automated one from a schedule or a matched event. Absent
     * on rows written before triggers were recorded.
     * @public
     */
    triggerType?: ScanTrigger | undefined;
    /**
     * Number of tables discovered by the scan (SCAN rows).
     * @public
     */
    tablesDiscovered?: number | undefined;
    /**
     * Number of tables approved as of this review (REVIEW rows).
     * @public
     */
    tablesApproved?: number | undefined;
    /**
     * Timestamp when the scan job completed (SCAN rows).
     * @public
     */
    completedAt?: Date | undefined;
    /**
     * Error message if the scan job failed (SCAN rows).
     * @public
     */
    errorMessage?: string | undefined;
    /**
     * The steward's decision for a REVIEW row.
     * @public
     */
    decision?: ReviewDecision | undefined;
    /**
     * True when this event resolved a re-scan review (rather than an initial
     * approve/reject). REVIEW rows only.
     * @public
     */
    isRescan?: boolean | undefined;
}
/**
 * Standard pagination output
 * @public
 */
export interface ListSourceScanJobsOutput {
    /**
     * Opaque token for fetching the next page; absent when there are no more results.
     * @public
     */
    nextToken?: string | undefined;
    /**
     * History entries, newest first.
     * @public
     */
    items: ScanJobEntry[] | undefined;
}
/**
 * Standard pagination input
 * @public
 */
export interface ListSourceTablesInput {
    /**
     * Pagination token from a previous response.
     * @public
     */
    nextToken?: string | undefined;
    /**
     * Maximum number of items to return per page (default and maximum 50,
     * the catalog search page limit). For compatibility with clients
     * written against the earlier 1000 bound, the server still reduces a
     * value from 51 to 1000 to 50 rather than rejecting it.
     * @public
     */
    maxResults?: number | undefined;
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Identifier of the source whose tables to list.
     * @public
     */
    sourceId: string | undefined;
    /**
     * Review status for enriched metadata.
     * @public
     */
    reviewStatus?: ReviewStatus | undefined;
}
/**
 * A summary record for a source table in list/get responses: identifiers,
 * database, column and approved-column counts, review status, and enrichment
 * source.
 * @public
 */
export interface TableSummary {
    /**
     * Unique table identifier (database.table format).
     * @public
     */
    tableId: string | undefined;
    /**
     * Table name.
     * @public
     */
    name: string | undefined;
    /**
     * Database the table belongs to.
     * @public
     */
    database: string | undefined;
    /**
     * Number of columns in the table.
     * @public
     */
    columnCount?: number | undefined;
    /**
     * Number of columns with reviewStatus=APPROVED. Allows the UI to show
     * approval progress (columnsApproved / columnCount) without fetching
     * per-column detail.
     * @public
     */
    columnsApproved?: number | undefined;
    /**
     * Number of columns the re-scan found removed from the source (retained,
     * pending deletion on approval). Lets the list surface column-level removals
     * in the Review status column.
     * @public
     */
    columnsPendingDeletion?: number | undefined;
    /**
     * Number of inferred foreign keys on this table with
     * ``reviewStatus=PENDING_REVIEW`` — relationships that a cross-source
     * inference pass has proposed and a steward has not yet decided on.
     * Non-zero on tables whose parent source is already ``APPROVED``
     * signals that the source's Approve button has already been clicked
     * but a later cross-source pass has since found new relationships to
     * review; the steward can drill in per-table and use per-relationship
     * review (``PATCH /keys``) or per-table Approve to settle them.
     * Absent when zero to keep response bodies small.
     * @public
     */
    pendingRelationships?: number | undefined;
    /**
     * Review status for enriched metadata.
     * @public
     */
    reviewStatus: ReviewStatus | undefined;
    /**
     * Origin of the table's business metadata.
     * @public
     */
    enrichmentSource?: string | undefined;
    /**
     * True when a re-scan found this table removed from the source; it is
     * deleted on approve unless the steward keeps it. Absent/false otherwise.
     * @public
     */
    pendingDeletion?: boolean | undefined;
    /**
     * True when this table was created by the re-scan under review (net-new
     * since the last approved scan). Derived from the re-scan backup; not
     * persisted; absent outside RESCAN_REVIEW.
     * @public
     */
    added?: boolean | undefined;
    /**
     * Human-readable warning that the table cannot be queried through the
     * source's execution engine, even though it was discovered. Set on
     * Athena-federated sources when the table name or a column name contains a
     * character Athena federation cannot address: a non-ASCII identifier,
     * punctuation such as `#`, `-` or `$`, or a space. Derived at list time
     * from the stored names; not persisted. Absent when the table is fully
     * addressable.
     * @public
     */
    queryWarning?: string | undefined;
}
/**
 * Standard pagination output
 * @public
 */
export interface ListSourceTablesOutput {
    /**
     * Opaque token for fetching the next page; absent when there are no more results.
     * @public
     */
    nextToken?: string | undefined;
    /**
     * Page of table summaries.
     * @public
     */
    items: TableSummary[] | undefined;
    /**
     * Number of assets skipped due to retrieval or parsing failures.
     * Present only when one or more assets could not be loaded, indicating
     * a degraded (partial) response.
     * @public
     */
    skippedAssets?: number | undefined;
}
/**
 * @public
 */
export interface PutSourceEventRescanInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Identifier of the source to configure.
     * @public
     */
    sourceId: string | undefined;
    /**
     * Whether event-driven rescans should be active.
     * @public
     */
    enabled: boolean | undefined;
}
/**
 * @public
 */
export interface PutSourceEventRescanOutput {
    /**
     * Identifier of the source.
     * @public
     */
    sourceId: string | undefined;
    /**
     * The resulting event-driven rescan configuration.
     * @public
     */
    eventRescan: EventRescanConfig | undefined;
}
/**
 * @public
 */
export interface PutSourceRescanScheduleInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Identifier of the source to schedule rescans for.
     * @public
     */
    sourceId: string | undefined;
    /**
     * Whether the recurring rescan should be active.
     * @public
     */
    enabled: boolean | undefined;
    /**
     * EventBridge schedule expression (e.g. "rate(1 day)" or
     * "cron(0 3 * * ? *)"). Required when enabled=true.
     *
     * The cadence is floored, because every tick is a full discovery plus
     * enrichment pass. A `rate()` below the floor is rejected with 400, a
     * `cron()` must name a single minute so it cannot fire sub-hourly, and
     * one-time `at()` expressions are not accepted.
     * @public
     */
    scheduleExpression?: string | undefined;
    /**
     * IANA timezone for cron evaluation. Defaults to UTC.
     * @public
     */
    timezone?: string | undefined;
}
/**
 * @public
 */
export interface PutSourceRescanScheduleOutput {
    /**
     * Identifier of the source.
     * @public
     */
    sourceId: string | undefined;
    /**
     * The resulting schedule configuration.
     * @public
     */
    rescanSchedule: RescanSchedule | undefined;
}
/**
 * @public
 */
export interface RejectSourceInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Identifier of the source to reject.
     * @public
     */
    sourceId: string | undefined;
}
/**
 * @public
 */
export interface RejectSourceOutput {
    /**
     * Identifier of the source being rejected.
     * @public
     */
    sourceId: string | undefined;
    /**
     * Unified lifecycle status for all source types.
     * @public
     */
    status: SourceStatus | undefined;
}
/**
 * @public
 */
export interface RescanSourceInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Identifier of the source to rescan.
     * @public
     */
    sourceId: string | undefined;
    /**
     * Acknowledge that starting this re-scan discards an open re-scan
     * review. Required only when the source is in RESCAN_REVIEW: a fresh
     * re-scan re-diffs against the last APPROVED state, so any review
     * decisions or edits made inside the open review window are lost.
     * Omitting it in that state returns 409 rather than silently
     * discarding the review. Ignored from every other status, where a
     * re-scan discards nothing.
     * @public
     */
    confirmDiscardOpenReview?: boolean | undefined;
    /**
     * Optional idempotency token. A retry with the same token and the same
     * parameters within 24 hours returns the original result instead of
     * starting another scan; reusing the token with different parameters
     * is rejected with ConflictError (409).
     * @public
     */
    clientToken?: string | undefined;
}
/**
 * @public
 */
export interface RescanSourceOutput {
    /**
     * Identifier of the rescanned source.
     * @public
     */
    sourceId?: string | undefined;
    /**
     * Unified lifecycle status for all source types.
     * @public
     */
    status?: SourceStatus | undefined;
}
/**
 * @public
 */
export interface ReviewSourceColumnInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Identifier of the source containing the column.
     * @public
     */
    sourceId: string | undefined;
    /**
     * Table identifier (database.table format).
     * @public
     */
    tableId: string | undefined;
    /**
     * Column name identifier.
     * @public
     */
    columnName: string | undefined;
    /**
     * Decision a steward can make on enriched metadata.
     * @public
     */
    decision: ReviewDecision | undefined;
}
/**
 * @public
 */
export interface ReviewSourceColumnOutput {
    /**
     * Identifier of the table containing the column.
     * @public
     */
    tableId: string | undefined;
    /**
     * Name of the reviewed column.
     * @public
     */
    columnName: string | undefined;
    /**
     * Review status for enriched metadata.
     * @public
     */
    reviewStatus: ReviewStatus | undefined;
}
/**
 * @public
 */
export interface ReviewSourceTableInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Identifier of the source containing the table.
     * @public
     */
    sourceId: string | undefined;
    /**
     * Table identifier (database.table format).
     * @public
     */
    tableId: string | undefined;
    /**
     * Decision a steward can make on enriched metadata.
     * @public
     */
    decision: ReviewDecision | undefined;
}
/**
 * @public
 */
export interface ReviewSourceTableOutput {
    /**
     * Identifier of the reviewed table.
     * @public
     */
    tableId: string | undefined;
    /**
     * Review status for enriched metadata.
     * @public
     */
    reviewStatus: ReviewStatus | undefined;
}
/**
 * @public
 */
export interface StopSourceIngestionInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Identifier of the document source whose ingestion should stop.
     * @public
     */
    sourceId: string | undefined;
    /**
     * The run the caller observed, from `documentDetails.currentRunId`.
     * @public
     */
    expectedRunId: string | undefined;
    /**
     * The generation the caller observed, from
     * `documentDetails.ingestionGeneration`. At most 2^53 - 1, the
     * largest integer a JavaScript client can send exactly.
     * @public
     */
    expectedGeneration: number | undefined;
    /**
     * Idempotency token for this stop request. Reuse it only to retry
     * the same request.
     * @public
     */
    clientRequestToken: string | undefined;
}
/**
 * @public
 */
export interface StopSourceIngestionOutput {
    /**
     * Identifier of the source.
     * @public
     */
    sourceId: string | undefined;
    /**
     * `STOPPING`: the stop of this run is accepted. It names the
     * accepted stop, not the source's current status, which GetSource
     * returns (a replay can find the source already `SCAN_STOPPED`).
     * @public
     */
    status: SourceStatus | undefined;
    /**
     * The run accepted for stopping.
     * @public
     */
    runId: string | undefined;
    /**
     * The generation accepted for stopping.
     * @public
     */
    generation: number | undefined;
}
/**
 * Steward-supplied overrides applied to discovered metadata: description,
 * synonyms, glossary terms, and tags.
 * @public
 */
export interface MetadataOverrides {
    /**
     * Override description for the table or column.
     * @public
     */
    description?: string | undefined;
    /**
     * Override synonyms or aliases.
     * @public
     */
    synonyms?: string[] | undefined;
    /**
     * Override business glossary terms.
     * @public
     */
    glossaryTerms?: string[] | undefined;
    /**
     * Override classification tags.
     * @public
     */
    tags?: string[] | undefined;
}
/**
 * @public
 */
export interface UpdateSourceColumnMetadataInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Identifier of the source containing the column.
     * @public
     */
    sourceId: string | undefined;
    /**
     * Table identifier (database.table format).
     * @public
     */
    tableId: string | undefined;
    /**
     * Column name identifier.
     * @public
     */
    columnName: string | undefined;
    /**
     * Steward-supplied overrides applied to discovered metadata: description,
     * synonyms, glossary terms, and tags.
     * @public
     */
    overrides: MetadataOverrides | undefined;
}
/**
 * @public
 */
export interface UpdateSourceColumnMetadataOutput {
    /**
     * Identifier of the table containing the column.
     * @public
     */
    tableId: string | undefined;
    /**
     * Name of the updated column.
     * @public
     */
    columnName: string | undefined;
    /**
     * Review status for enriched metadata.
     * @public
     */
    reviewStatus: ReviewStatus | undefined;
}
/**
 * @public
 */
export interface UpdateSourceMetadataInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Identifier of the source to update.
     * @public
     */
    sourceId: string | undefined;
    /**
     * Human-readable display name. Allows spaces and punctuation. 1–128 chars.
     * @public
     */
    name?: string | undefined;
    /**
     * Glue Data Catalog database connection configuration.
     * @public
     */
    glueConfiguration?: GlueConfiguration | undefined;
    /**
     * JDBC database connection configuration.
     * @public
     */
    jdbcConfiguration?: JdbcConfiguration | undefined;
    /**
     * Custom Athena Query Federation connector configuration — the
     * CUSTOM_CONNECTOR sub-type. The connector is a Lambda the customer authors
     * and deploys in their own account, which this service registers as a
     * Lambda-backed Athena data catalog in its own account; both discovery and
     * serve-time queries run through Athena against that catalog.
     *
     * Unlike GlueConfiguration there is no Glue database behind the source, so
     * there is no catalogId and no cross-account IAM role to assume: the customer
     * grants access on the connector Lambda's own resource policy instead. There
     * is also no region member — the connector must live in this deployment's
     * region (see connectorFunctionArn).
     * @public
     */
    customConnectorConfiguration?: CustomConnectorConfiguration | undefined;
    /**
     * RDF_SPARQL policy update. Supply the current full configuration with
     * the desired predicatePolicy. Connection fields,
     * authentication and dataNamedGraph must remain unchanged.
     * A policy change pauses queries until reachability re-verification succeeds.
     * @public
     */
    sparqlConfiguration?: SparqlConfiguration | undefined;
    /**
     * Whether AI-powered metadata enrichment runs for this source.
     * @public
     */
    metadataEnrichmentEnabled?: boolean | undefined;
}
/**
 * @public
 */
export interface UpdateSourceMetadataOutput {
    /**
     * Identifier of the updated source.
     * @public
     */
    sourceId: string | undefined;
    /**
     * Unified lifecycle status for all source types.
     * @public
     */
    status: SourceStatus | undefined;
    /**
     * Timestamp when the source was last updated.
     * @public
     */
    updatedAt: Date | undefined;
}
/**
 * Steward-supplied foreign key relationship. Stored with
 * source = STEWARD_SPECIFIED.
 * @public
 */
export interface ForeignKeyInput {
    /**
     * Column name identifier.
     * @public
     */
    column: string | undefined;
    /**
     * Referenced table.
     * @public
     */
    targetTable: string | undefined;
    /**
     * Referenced column in the target table.
     * @public
     */
    targetColumn?: string | undefined;
    /**
     * Origin of the key. Preserved on a steward review so an approved inferred
     * relationship keeps its AI_INFERRED provenance (#1088).
     * @public
     */
    source?: string | undefined;
    /**
     * Steward review decision for an inferred relationship (#1088): APPROVED or
     * REJECTED. Omitted for a plain steward-authored edit (treated as approved).
     * @public
     */
    reviewStatus?: string | undefined;
    /**
     * Datasource id of the target table for a cross-source relationship (#1088).
     * @public
     */
    targetDatasourceId?: string | undefined;
    /**
     * Provenance note, preserved across a review round-trip (#1088).
     * @public
     */
    provenance?: string | undefined;
}
/**
 * Steward-supplied primary key. Replaces the table's primary key; an empty
 * columns list clears it. Stored with source = STEWARD_SPECIFIED.
 * @public
 */
export interface PrimaryKeyInput {
    /**
     * Column names composing the primary key; empty list clears it.
     * @public
     */
    columns: string[] | undefined;
}
/**
 * @public
 */
export interface UpdateSourceTableKeysInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Identifier of the source containing the table.
     * @public
     */
    sourceId: string | undefined;
    /**
     * Table identifier (database.table format).
     * @public
     */
    tableId: string | undefined;
    /**
     * Steward-supplied primary key. Replaces the table's primary key; an empty
     * columns list clears it. Stored with source = STEWARD_SPECIFIED.
     * @public
     */
    primaryKey?: PrimaryKeyInput | undefined;
    /**
     * Foreign-key relationships to set for the table.
     * @public
     */
    foreignKeys?: ForeignKeyInput[] | undefined;
}
/**
 * @public
 */
export interface UpdateSourceTableKeysOutput {
    /**
     * Identifier of the updated table.
     * @public
     */
    tableId: string | undefined;
    /**
     * Review status for enriched metadata.
     * @public
     */
    reviewStatus: ReviewStatus | undefined;
}
/**
 * @public
 */
export interface UpdateSourceTableMetadataInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Identifier of the source containing the table.
     * @public
     */
    sourceId: string | undefined;
    /**
     * Table identifier (database.table format).
     * @public
     */
    tableId: string | undefined;
    /**
     * Steward-supplied overrides applied to discovered metadata: description,
     * synonyms, glossary terms, and tags.
     * @public
     */
    overrides: MetadataOverrides | undefined;
}
/**
 * @public
 */
export interface UpdateSourceTableMetadataOutput {
    /**
     * Identifier of the updated table.
     * @public
     */
    tableId: string | undefined;
    /**
     * Review status for enriched metadata.
     * @public
     */
    reviewStatus: ReviewStatus | undefined;
}
