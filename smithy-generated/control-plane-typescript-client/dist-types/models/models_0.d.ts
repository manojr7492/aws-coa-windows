import type { DocumentType as __DocumentType } from "@smithy/types";
import type { CompiledQueryLanguage, EvaluateFilterOp, EvaluateFilterOperator, EvaluateRead, EvaluateSegmentLogic, EvaluateStatus, ExportFormat, ExportSerialization, FilterOp, GovernedObjectKind, GraphVertexKind, ImportJobStatus, IncludeMode, InductionJobStatus, InductionSourceType, IngestJobState, JoinRelationship, MatchType, MeasureAgg, MetricDocumentFormat, MetricKind, MetricView, NamespaceStatus, OntologyDeploymentStatus, OntologyFileFormat, OntologyType, OntologyVersionStatus, ParamType, PrincipalType, ProposalStatus, ProposalValidationJobStatus, ProposalValidationSeverity, ProposalValidationTier, RuleKind, RuleSource, RuleStatus, SegmentAbsence, SegmentComparisonOperator, SegmentParameterType, SqlDialect, StudioChangeKind, StudioChangeSetStatus, StudioChangeSource, StudioChatEventType, StudioConflictCode, StudioEdgeKind, StudioFindingSeverity, StudioGraphMode, StudioMatchKind, StudioPreviewMark, StudioQueryCellType, StudioQueryLanguage, StudioQueryTarget, StudioQuestionStatus, StudioRenameKind, StudioTermKind, StudioTurnStatus, TimeGrain, VkgHealthStatus, WarningSeverity } from "./enums";
/**
 * Health of the ontology-induction subsystem's dependencies: the graph store (Neptune Analytics),
 * vector store (OpenSearch), Bedrock embeddings backend, and description LLM (Bedrock Converse).
 * @public
 */
export interface OntologyInductionHealth {
    /**
     * Graph store (Neptune Analytics) status
     * @public
     */
    graphStore?: string | undefined;
    /**
     * Vector store (OpenSearch) status
     * @public
     */
    vectorStore?: string | undefined;
    /**
     * Bedrock embeddings backend status
     * @public
     */
    bedrockEmbeddings?: string | undefined;
    /**
     * Description LLM (Bedrock Converse) status
     * @public
     */
    descriptionLlm?: string | undefined;
}
/**
 * @public
 */
export interface GetSystemHealthOutput {
    /**
     * Overall system status: "ok" or "degraded"
     * @public
     */
    status: string | undefined;
    /**
     * Ontology induction subsystem health (graph store, vector store, Bedrock)
     * @public
     */
    ontologyInduction?: OntologyInductionHealth | undefined;
    /**
     * DynamoDB sources table status
     * @public
     */
    dynamodb?: string | undefined;
    /**
     * Neptune KG (GraphRAG) status
     * @public
     */
    neptuneKg?: string | undefined;
    /**
     * OpenSearch Serverless collection status
     * @public
     */
    opensearch?: string | undefined;
}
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
 * @public
 */
export interface HealthCheckOutput {
    /**
     * Liveness status; "ok" when the service is up.
     * @public
     */
    status: string | undefined;
}
/**
 * The request body for creating a namespace-scoped grant, binding a principal to
 * a role and optionally scoping data access via a table allowlist, column denylist, and allowed-metrics list.
 * @public
 */
export interface CreateGrantRequest {
    /**
     * Whether the principal is a user, group, or agent.
     * @public
     */
    principalType: PrincipalType | undefined;
    /**
     * Identifier of the principal to bind to the role.
     * @public
     */
    principalId: string | undefined;
    /**
     * Name of the role to assign to the principal.
     * @public
     */
    role: string | undefined;
    /**
     * Optional list of tables to restrict data access to.
     * @public
     */
    tableAllowlist?: string[] | undefined;
    /**
     * Optional per-table columns to deny access to.
     * @public
     */
    columnDenylist?: Record<string, string[]> | undefined;
    /**
     * Optional list of metrics to permit access to.
     * @public
     */
    allowedMetrics?: string[] | undefined;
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
export interface CreateGrantInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * The request body for creating a namespace-scoped grant, binding a principal to
     * a role and optionally scoping data access via a table allowlist, column denylist, and allowed-metrics list.
     * @public
     */
    body: CreateGrantRequest | undefined;
}
/**
 * A namespace grant record returned in responses, describing the principal, the
 * role assigned to it, and any table allowlist, column denylist, or allowed-metrics scoping within the namespace.
 * @public
 */
export interface GrantSummary {
    /**
     * Unique identifier of the grant.
     * @public
     */
    grantId: string | undefined;
    /**
     * Identifier of the namespace the grant applies to.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Whether the principal is a user, group, or agent.
     * @public
     */
    principalType: PrincipalType | undefined;
    /**
     * Identifier of the principal the grant is bound to.
     * @public
     */
    principalId: string | undefined;
    /**
     * Name of the role assigned to the principal.
     * @public
     */
    role: string | undefined;
    /**
     * Identifier of the principal that created the grant.
     * @public
     */
    grantedBy: string | undefined;
    /**
     * Timestamp when the grant was created.
     * @public
     */
    grantedAt: string | undefined;
    /**
     * Optional list of tables the grant restricts data access to.
     * @public
     */
    tableAllowlist?: string[] | undefined;
    /**
     * Optional per-table columns the grant denies access to.
     * @public
     */
    columnDenylist?: Record<string, string[]> | undefined;
    /**
     * Optional list of metrics the grant permits access to.
     * @public
     */
    allowedMetrics?: string[] | undefined;
}
/**
 * @public
 */
export interface CreateGrantOutput {
    /**
     * A namespace grant record returned in responses, describing the principal, the
     * role assigned to it, and any table allowlist, column denylist, or allowed-metrics scoping within the namespace.
     * @public
     */
    grant: GrantSummary | undefined;
}
/**
 * The request body for creating a platform-scoped grant, binding a principal to a
 * platform role that applies across all namespaces.
 * @public
 */
export interface CreatePlatformGrantRequest {
    /**
     * Whether the principal is a user, group, or agent.
     * @public
     */
    principalType: PrincipalType | undefined;
    /**
     * Identifier of the principal to bind to the platform role.
     * @public
     */
    principalId: string | undefined;
    /**
     * Name of the platform role to assign to the principal.
     * @public
     */
    role: string | undefined;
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
export interface CreatePlatformGrantInput {
    /**
     * The request body for creating a platform-scoped grant, binding a principal to a
     * platform role that applies across all namespaces.
     * @public
     */
    body: CreatePlatformGrantRequest | undefined;
}
/**
 * A platform-scoped grant record returned in responses, binding a principal to a
 * platform role that applies across all namespaces (no namespaceId or per-namespace data-access scoping).
 * @public
 */
export interface PlatformGrantSummary {
    /**
     * Unique identifier of the platform grant.
     * @public
     */
    grantId: string | undefined;
    /**
     * Whether the principal is a user, group, or agent.
     * @public
     */
    principalType: PrincipalType | undefined;
    /**
     * Identifier of the principal the grant is bound to.
     * @public
     */
    principalId: string | undefined;
    /**
     * Name of the platform role assigned to the principal.
     * @public
     */
    role: string | undefined;
    /**
     * Identifier of the principal that created the grant.
     * @public
     */
    grantedBy: string | undefined;
    /**
     * Timestamp when the grant was created.
     * @public
     */
    grantedAt: string | undefined;
}
/**
 * @public
 */
export interface CreatePlatformGrantOutput {
    /**
     * A platform-scoped grant record returned in responses, binding a principal to a
     * platform role that applies across all namespaces (no namespaceId or per-namespace data-access scoping).
     * @public
     */
    grant: PlatformGrantSummary | undefined;
}
/**
 * @public
 */
export interface DeleteGrantInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Identifier of the grant to revoke.
     * @public
     */
    grantId: string | undefined;
}
/**
 * @public
 */
export interface DeleteGrantOutput {
}
/**
 * @public
 */
export interface DeletePlatformGrantInput {
    /**
     * Identifier of the platform grant to revoke.
     * @public
     */
    grantId: string | undefined;
}
/**
 * @public
 */
export interface DeletePlatformGrantOutput {
}
/**
 * Standard pagination input
 * @public
 */
export interface ListNamespaceGrantsInput {
    /**
     * Pagination cursor from a previous response.
     * @public
     */
    nextToken?: string | undefined;
    /**
     * Maximum number of grants to return per page.
     * @public
     */
    maxResults?: number | undefined;
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Optional principal identifier to filter the grants by.
     * @public
     */
    principal?: string | undefined;
}
/**
 * Standard pagination output
 * @public
 */
export interface ListNamespaceGrantsOutput {
    /**
     * Opaque token for fetching the next page; absent when there are no more results.
     * @public
     */
    nextToken?: string | undefined;
    /**
     * The page of namespace grants.
     * @public
     */
    grants: GrantSummary[] | undefined;
}
/**
 * Standard pagination input
 * @public
 */
export interface ListPlatformGrantsInput {
    /**
     * Pagination cursor from a previous response.
     * @public
     */
    nextToken?: string | undefined;
    /**
     * Maximum number of grants to return per page.
     * @public
     */
    maxResults?: number | undefined;
    /**
     * Optional principal identifier to filter the grants by.
     * @public
     */
    principal?: string | undefined;
}
/**
 * Standard pagination output
 * @public
 */
export interface ListPlatformGrantsOutput {
    /**
     * Opaque token for fetching the next page; absent when there are no more results.
     * @public
     */
    nextToken?: string | undefined;
    /**
     * The page of platform grants.
     * @public
     */
    grants: PlatformGrantSummary[] | undefined;
}
/**
 * @public
 */
export interface ListPrincipalGrantsInput {
    /**
     * Identifier of the principal whose grants to list (`me`).
     * @public
     */
    principalId: string | undefined;
    /**
     * Pagination cursor from a previous response.
     * @public
     */
    nextToken?: string | undefined;
    /**
     * Maximum number of grants to return per page (default 1000).
     * @public
     */
    maxResults?: number | undefined;
}
/**
 * Standard pagination output
 * @public
 */
export interface ListPrincipalGrantsOutput {
    /**
     * Opaque token for fetching the next page; absent when there are no more results.
     * @public
     */
    nextToken?: string | undefined;
    /**
     * The page of namespace grants held by the principal.
     * @public
     */
    grants: GrantSummary[] | undefined;
}
/**
 * @public
 */
export interface ApplyStudioChangesInput {
    /**
     * Namespace id.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Proposal id.
     * @public
     */
    proposalId: string | undefined;
    /**
     * Ops, applied in order (at most 100).
     * @public
     */
    ops: __DocumentType[] | undefined;
    /**
     * The revision the change set was made against.
     * @public
     */
    expectedRevision: number | undefined;
    /**
     * Compute the result and store nothing.
     * @public
     */
    dryRun?: boolean | undefined;
}
/**
 * A sentence as its stable code and the values it names.
 * @public
 */
export interface StudioMessage {
    /**
     * The code.
     * @public
     */
    code: string | undefined;
    /**
     * The values, by placeholder.
     * @public
     */
    params: Record<string, string> | undefined;
}
/**
 * The result of a write to the draft.
 * @public
 */
export interface ApplyStudioChangesOutput {
    /**
     * The new revision (the current one for a dry run).
     * @public
     */
    revision: number | undefined;
    /**
     * True when nothing was stored.
     * @public
     */
    dryRun: boolean | undefined;
    /**
     * Warnings such as duplicate labels, a merge of classes mapped from different tables, or a mapped property whose domain or range moved to a parent class, in English.
     * @public
     */
    warnings: string[] | undefined;
    /**
     * The lines of `warnings` as codes with their values, in the same order: at most the first 100. The codes: `MERGE_MAPPED_TABLES` (`source`, `target`, `sourceTables`, `targetTables`: the tables of each class joined by ", "), `DOMAIN_ON_PARENT_TABLE` (`property`, `tables`, `domain`, `mappedClass`) or `DOMAIN_ON_PARENT_MAP` (`property`, `map`, `domain`, `mappedClass`) for a mapped property whose domain moved to a parent class, `RANGE_ON_PARENT` (`property`, `mappedClass`, `range`) for a relationship whose range moved to a parent of the class it joins, `RANGE_UNCONFIRMED` (`property`, `range`) for a range an IRI template cannot confirm, `DOMAIN_GIVEN_BACK_TABLE` (`deleted`, `property`, `tables`, `classes`) or `DOMAIN_GIVEN_BACK_MAP` (`deleted`, `property`, `map`, `classes`) and `RANGE_GIVEN_BACK` (`deleted`, `property`, `classes`) for a mapped property whose domain or range was a deleted parent and is now the classes its mapping reads, and `ANOTHER_CLASS_LABELLED`, `ANOTHER_RELATIONSHIP_LABELLED` or `ANOTHER_ATTRIBUTE_LABELLED` (`label`, `iri`) for a duplicate label. Show the line of `warnings` for a code you do not know.
     * @public
     */
    warningMessages?: StudioMessage[] | undefined;
    /**
     * IRIs the change set minted, in op order.
     * @public
     */
    created: string[] | undefined;
    /**
     * Added, removed and changed IRIs per kind (`classes`, `objectProperties`, `datatypeProperties`).
     * @public
     */
    diff: __DocumentType | undefined;
    /**
     * True when a change set is in effect that undo would revert.
     * @public
     */
    canUndo: boolean | undefined;
    /**
     * True when an undone change set can be applied again.
     * @public
     */
    canRedo: boolean | undefined;
}
/**
 * An op a rebase could not replay on the newest version.
 * @public
 */
export interface StudioRebaseFailure {
    /**
     * The op's id; pass it in `skipOps` to rebase without the op.
     * @public
     */
    opId: string | undefined;
    /**
     * The op as it was stored, a JSON object whose `op` names its kind.
     * @public
     */
    op: __DocumentType | undefined;
    /**
     * Why the op does not replay.
     * @public
     */
    error: string | undefined;
}
/**
 * The `detail` of a `StudioConflictError`. Only the members its `code` names are present.
 * @public
 */
export interface StudioConflictDetail {
    /**
     * What was refused.
     * @public
     */
    code: StudioConflictCode | undefined;
    /**
     * Human-readable description of the refusal.
     * @public
     */
    message: string | undefined;
    /**
     * `DraftConflict`: the draft's current revision. `RebaseFailed`: the revision, which the rebase
     * left unchanged. `ChangeSetStale`: the revision the change set was tried on.
     * @public
     */
    revision?: number | undefined;
    /**
     * `ProposalNotEditable`: the proposal's status. `ChangeSetNotPending`: the change set's status,
     * `applied` or `discarded`.
     * @public
     */
    status?: string | undefined;
    /**
     * `InvalidChange` and `ChangeSetStale`: the position of the op that does not apply.
     * @public
     */
    opIndex?: number | undefined;
    /**
     * `RebaseFailed`: the ops that do not replay on the newest version.
     * @public
     */
    failures?: StudioRebaseFailure[] | undefined;
    /**
     * `TurnInProgress`: the turn that is still running.
     * @public
     */
    turnId?: string | undefined;
    /**
     * `RebaseRequired`: the version the draft was built on.
     * @public
     */
    baseVersion?: number | undefined;
    /**
     * `RebaseRequired`: the newest published version.
     * @public
     */
    headVersion?: number | undefined;
}
/**
 * @public
 */
export interface ApplyStudioChangeSetInput {
    /**
     * Namespace id.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Proposal id.
     * @public
     */
    proposalId: string | undefined;
    /**
     * Change set id.
     * @public
     */
    changeSetId: string | undefined;
    /**
     * The revision on screen.
     * @public
     */
    expectedRevision: number | undefined;
    /**
     * The ops to apply; all of them when absent.
     * @public
     */
    opIndexes?: number[] | undefined;
}
/**
 * Why a change set no longer applies to a newer revision of the draft.
 * @public
 */
export interface StudioChangeSetStale {
    /**
     * The revision it was tried on.
     * @public
     */
    revision: number | undefined;
    /**
     * What failed.
     * @public
     */
    message: string | undefined;
    /**
     * Index of the op that failed.
     * @public
     */
    opIndex: number | undefined;
}
/**
 * A change set the assistant proposed.
 * @public
 */
export interface StudioChangeSet {
    /**
     * Change set id.
     * @public
     */
    changeSetId: string | undefined;
    /**
     * The turn that proposed it.
     * @public
     */
    turnId?: string | undefined;
    /**
     * Status.
     * @public
     */
    status: StudioChangeSetStatus | undefined;
    /**
     * When it was proposed.
     * @public
     */
    createdAt?: string | undefined;
    /**
     * The revision it was checked on when it was proposed.
     * @public
     */
    createdRevision: number | undefined;
    /**
     * Who sent the message it answers.
     * @public
     */
    createdBy?: string | undefined;
    /**
     * The assistant's reason; empty when `rationaleWithheld`.
     * @public
     */
    rationale: string | undefined;
    /**
     * True when the caller's grant declares `allowedMetrics` and the turn that proposed it ran with the governed
     * metrics shown, or before turns recorded it: the reason may name them. Absent otherwise. Its `ops` and summary
     * lines are shown as written even then, also while it is pending: they are what applying it writes into the draft.
     * @public
     */
    rationaleWithheld?: boolean | undefined;
    /**
     * Its ops, in order, as typed ops (see `StudioOpList`).
     * @public
     */
    ops: __DocumentType[] | undefined;
    /**
     * One line per op, in English.
     * @public
     */
    summary: string[] | undefined;
    /**
     * The lines of `summary` as codes with their values, in the same order, with the codes of `StudioHistoryEntry` `summaryMessages`. Absent for a change set proposed before the codes, which has only `summary`.
     * @public
     */
    summaryMessages?: StudioMessage[] | undefined;
    /**
     * Warnings of its dry run, in English.
     * @public
     */
    warnings: string[] | undefined;
    /**
     * The lines of `warnings` as codes with their values, in the same order: at most the first 100, with the codes of `StudioChangeView` `warningMessages`. Absent for a change set proposed before the codes.
     * @public
     */
    warningMessages?: StudioMessage[] | undefined;
    /**
     * How many IRIs it adds, removes and changes per kind.
     * @public
     */
    diffCounts?: __DocumentType | undefined;
    /**
     * The revision it was applied as.
     * @public
     */
    appliedRevision?: number | undefined;
    /**
     * The ops that were applied.
     * @public
     */
    appliedOpIndexes?: number[] | undefined;
    /**
     * Who applied it.
     * @public
     */
    appliedBy?: string | undefined;
    /**
     * When it was applied.
     * @public
     */
    appliedAt?: string | undefined;
    /**
     * Who discarded it.
     * @public
     */
    discardedBy?: string | undefined;
    /**
     * When it was discarded.
     * @public
     */
    discardedAt?: string | undefined;
    /**
     * Set when applying it to a newer revision failed; cleared when a later apply works.
     * @public
     */
    stale?: StudioChangeSetStale | undefined;
}
/**
 * The result of a write to the draft.
 * @public
 */
export interface ApplyStudioChangeSetOutput {
    /**
     * The new revision (the current one for a dry run).
     * @public
     */
    revision: number | undefined;
    /**
     * True when nothing was stored.
     * @public
     */
    dryRun: boolean | undefined;
    /**
     * Warnings such as duplicate labels, a merge of classes mapped from different tables, or a mapped property whose domain or range moved to a parent class, in English.
     * @public
     */
    warnings: string[] | undefined;
    /**
     * The lines of `warnings` as codes with their values, in the same order: at most the first 100. The codes: `MERGE_MAPPED_TABLES` (`source`, `target`, `sourceTables`, `targetTables`: the tables of each class joined by ", "), `DOMAIN_ON_PARENT_TABLE` (`property`, `tables`, `domain`, `mappedClass`) or `DOMAIN_ON_PARENT_MAP` (`property`, `map`, `domain`, `mappedClass`) for a mapped property whose domain moved to a parent class, `RANGE_ON_PARENT` (`property`, `mappedClass`, `range`) for a relationship whose range moved to a parent of the class it joins, `RANGE_UNCONFIRMED` (`property`, `range`) for a range an IRI template cannot confirm, `DOMAIN_GIVEN_BACK_TABLE` (`deleted`, `property`, `tables`, `classes`) or `DOMAIN_GIVEN_BACK_MAP` (`deleted`, `property`, `map`, `classes`) and `RANGE_GIVEN_BACK` (`deleted`, `property`, `classes`) for a mapped property whose domain or range was a deleted parent and is now the classes its mapping reads, and `ANOTHER_CLASS_LABELLED`, `ANOTHER_RELATIONSHIP_LABELLED` or `ANOTHER_ATTRIBUTE_LABELLED` (`label`, `iri`) for a duplicate label. Show the line of `warnings` for a code you do not know.
     * @public
     */
    warningMessages?: StudioMessage[] | undefined;
    /**
     * IRIs the change set minted, in op order.
     * @public
     */
    created: string[] | undefined;
    /**
     * Added, removed and changed IRIs per kind (`classes`, `objectProperties`, `datatypeProperties`).
     * @public
     */
    diff: __DocumentType | undefined;
    /**
     * True when a change set is in effect that undo would revert.
     * @public
     */
    canUndo: boolean | undefined;
    /**
     * True when an undone change set can be applied again.
     * @public
     */
    canRedo: boolean | undefined;
    /**
     * The change set, now applied.
     * @public
     */
    changeSet: StudioChangeSet | undefined;
}
/**
 * @public
 */
export interface CheckStudioQuestionInput {
    /**
     * Namespace id.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Proposal id.
     * @public
     */
    proposalId: string | undefined;
    /**
     * Question id.
     * @public
     */
    questionId: string | undefined;
}
/**
 * @public
 */
export interface CheckStudioQuestionOutput {
    /**
     * The turn that checks the question.
     * @public
     */
    turnId: string | undefined;
    /**
     * Seq of the turn's first event.
     * @public
     */
    seq: number | undefined;
}
/**
 * @public
 */
export interface DeleteStudioQuestionInput {
    /**
     * Namespace id.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Question id.
     * @public
     */
    questionId: string | undefined;
}
/**
 * @public
 */
export interface DeleteStudioQuestionOutput {
}
/**
 * @public
 */
export interface DiscardStudioChangeSetInput {
    /**
     * Namespace id.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Proposal id.
     * @public
     */
    proposalId: string | undefined;
    /**
     * Change set id.
     * @public
     */
    changeSetId: string | undefined;
}
/**
 * The members of a change set the assistant proposed.
 * @public
 */
export interface DiscardStudioChangeSetOutput {
    /**
     * Change set id.
     * @public
     */
    changeSetId: string | undefined;
    /**
     * The turn that proposed it.
     * @public
     */
    turnId?: string | undefined;
    /**
     * Status.
     * @public
     */
    status: StudioChangeSetStatus | undefined;
    /**
     * When it was proposed.
     * @public
     */
    createdAt?: string | undefined;
    /**
     * The revision it was checked on when it was proposed.
     * @public
     */
    createdRevision: number | undefined;
    /**
     * Who sent the message it answers.
     * @public
     */
    createdBy?: string | undefined;
    /**
     * The assistant's reason; empty when `rationaleWithheld`.
     * @public
     */
    rationale: string | undefined;
    /**
     * True when the caller's grant declares `allowedMetrics` and the turn that proposed it ran with the governed
     * metrics shown, or before turns recorded it: the reason may name them. Absent otherwise. Its `ops` and summary
     * lines are shown as written even then, also while it is pending: they are what applying it writes into the draft.
     * @public
     */
    rationaleWithheld?: boolean | undefined;
    /**
     * Its ops, in order, as typed ops (see `StudioOpList`).
     * @public
     */
    ops: __DocumentType[] | undefined;
    /**
     * One line per op, in English.
     * @public
     */
    summary: string[] | undefined;
    /**
     * The lines of `summary` as codes with their values, in the same order, with the codes of `StudioHistoryEntry` `summaryMessages`. Absent for a change set proposed before the codes, which has only `summary`.
     * @public
     */
    summaryMessages?: StudioMessage[] | undefined;
    /**
     * Warnings of its dry run, in English.
     * @public
     */
    warnings: string[] | undefined;
    /**
     * The lines of `warnings` as codes with their values, in the same order: at most the first 100, with the codes of `StudioChangeView` `warningMessages`. Absent for a change set proposed before the codes.
     * @public
     */
    warningMessages?: StudioMessage[] | undefined;
    /**
     * How many IRIs it adds, removes and changes per kind.
     * @public
     */
    diffCounts?: __DocumentType | undefined;
    /**
     * The revision it was applied as.
     * @public
     */
    appliedRevision?: number | undefined;
    /**
     * The ops that were applied.
     * @public
     */
    appliedOpIndexes?: number[] | undefined;
    /**
     * Who applied it.
     * @public
     */
    appliedBy?: string | undefined;
    /**
     * When it was applied.
     * @public
     */
    appliedAt?: string | undefined;
    /**
     * Who discarded it.
     * @public
     */
    discardedBy?: string | undefined;
    /**
     * When it was discarded.
     * @public
     */
    discardedAt?: string | undefined;
    /**
     * Set when applying it to a newer revision failed; cleared when a later apply works.
     * @public
     */
    stale?: StudioChangeSetStale | undefined;
}
/**
 * @public
 */
export interface GetStudioAcceptPreviewInput {
    /**
     * Namespace id.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Proposal id.
     * @public
     */
    proposalId: string | undefined;
}
/**
 * A governed metric linked to a class that a deployment would remove.
 * @public
 */
export interface BreakingMetric {
    /**
     * Metric identifier (its name).
     * @public
     */
    metricId: string | undefined;
    /**
     * Display name of the metric.
     * @public
     */
    name: string | undefined;
    /**
     * IRI of the linked class the target version no longer contains.
     * @public
     */
    missingClassIri: string | undefined;
}
/**
 * The namespace's competency questions by the verdict of their latest check on one draft.
 * @public
 */
export interface StudioQuestionCoverage {
    /**
     * Every question of the namespace.
     * @public
     */
    total: number | undefined;
    /**
     * Latest check on this draft: `answerable`.
     * @public
     */
    answerable: number | undefined;
    /**
     * Latest check on this draft: `expressible`.
     * @public
     */
    expressible: number | undefined;
    /**
     * Latest check on this draft: `not_expressible`.
     * @public
     */
    notExpressible: number | undefined;
    /**
     * Not checked, or last checked on another proposal's draft.
     * @public
     */
    unchecked: number | undefined;
}
/**
 * A class or property an accept would rename or merge away.
 * @public
 */
export interface StudioRename {
    /**
     * IRI in the base version.
     * @public
     */
    fromIri: string | undefined;
    /**
     * IRI in the draft.
     * @public
     */
    toIri: string | undefined;
    /**
     * Renamed or merged.
     * @public
     */
    kind: StudioRenameKind | undefined;
}
/**
 * A term of the structured-query check.
 * @public
 */
export interface StudioStructuredTerm {
    /**
     * Term IRI.
     * @public
     */
    iri: string | undefined;
    /**
     * Term label (its IRI tail when it has none).
     * @public
     */
    label: string | undefined;
    /**
     * `unmappedProperties`: the mapped class the property is listed for: its first mapped domain class by IRI, or, for a relationship none of whose domains is mapped, its first mapped range class. `removedMappedProperties`: the class whose TriplesMap mapped it in the version the draft was built on (the first by IRI).
     * @public
     */
    domainIri?: string | undefined;
    /**
     * `labelDiffers`: the table or column name that structured queries keep using. `removedMappedProperties`: the column an attribute was read from, when every map of it read the same one.
     * @public
     */
    physicalName?: string | undefined;
    /**
     * `multiTableClasses`: the tables the class is mapped from, sorted (at most 20). `removedMappedClasses`: the tables it was mapped from in the version the draft was built on. A table is its datasource and its full `rr:tableName`; each is its dotted name, followed by its datasource id in brackets when another table has that name in another datasource.
     * @public
     */
    tables?: string[] | undefined;
}
/**
 * The terms of one finding of the structured-query check.
 * @public
 */
export interface StudioStructuredGroup {
    /**
     * Every term of the finding, counted.
     * @public
     */
    count: number | undefined;
    /**
     * The first 100 of them.
     * @public
     */
    terms: StudioStructuredTerm[] | undefined;
}
/**
 * What structured queries (Ontop and NL-to-SQL) cannot answer in the draft, and the names they keep using. A class is mapped when it is the `rr:class` of the subject map of a TriplesMap; a property is mapped when a PredicateObjectMap names it with `rr:predicate`, or with an `rr:predicateMap` whose `rr:constant` is the property. Read from the draft alone, except `mapsNoTable`, `removedMappedClasses` and `removedMappedProperties`, which compare it with the version it was built on.
 * @public
 */
export interface StudioStructuredCheck {
    /**
     * Classes that no TriplesMap maps, leaving out a parent (at any depth) or an equivalent (`owl:equivalentClass`) of a mapped class, which structured queries answer through that class. Structured queries cannot answer them.
     * @public
     */
    unmappedClasses: StudioStructuredGroup | undefined;
    /**
     * Attributes and relationships that no PredicateObjectMap maps although one of their domain classes is mapped, or, for a relationship, one of its range classes (the NL-to-SQL foreign-key walk follows it from either end). Structured queries do not use them. Each term has `domainIri`.
     * @public
     */
    unmappedProperties: StudioStructuredGroup | undefined;
    /**
     * Mapped classes read from one table, and their attributes, whose label is not the table or column name. Structured queries keep using that name. Each term has `physicalName`.
     * @public
     */
    labelDiffers: StudioStructuredGroup | undefined;
    /**
     * Mapped classes read from more than one table, which NL-to-SQL describes as one table. Each term has `tables`.
     * @public
     */
    multiTableClasses: StudioStructuredGroup | undefined;
    /**
     * Classes mapped in the version the draft was built on that the draft deletes: structured queries no longer answer from their tables. A renamed or merged class is not listed, since its maps move with it, nor one whose tables the draft still reads. Each term has `tables`.
     * @public
     */
    removedMappedClasses: StudioStructuredGroup | undefined;
    /**
     * Attributes and relationships mapped in the version the draft was built on that the draft deletes: structured queries no longer use their columns or joins. A renamed property is not listed, since its maps move with it, nor one whose column or join a map of the draft still reads from the same table, nor a mapped predicate that the ontology does not declare as an attribute or relationship (such as `rdfs:label`). Each term has `domainIri`, and an attribute read from one column has `physicalName`.
     * @public
     */
    removedMappedProperties: StudioStructuredGroup | undefined;
    /**
     * True when the draft maps no table although the version it was built on mapped at least one: structured queries are off once it is deployed.
     * @public
     */
    mapsNoTable: boolean | undefined;
    /**
     * Fixed message ("The table mappings of the version the draft was built on could not be read.") when that version could not be read, in which case `mapsNoTable` is false and `removedMappedClasses` and `removedMappedProperties` are empty; absent otherwise.
     * @public
     */
    error?: string | undefined;
    /**
     * The code of `error`, `BASE_MAPPING_UNREADABLE`; absent when that version was read.
     * @public
     */
    errorCode?: string | undefined;
}
/**
 * @public
 */
export interface GetStudioAcceptPreviewOutput {
    /**
     * Revision previewed.
     * @public
     */
    revision: number | undefined;
    /**
     * Version the draft was built on.
     * @public
     */
    baseVersion?: number | undefined;
    /**
     * Newest published version now.
     * @public
     */
    headVersion?: number | undefined;
    /**
     * True when accept would answer 409 `RebaseRequired`.
     * @public
     */
    rebaseRequired: boolean | undefined;
    /**
     * Added, removed and changed IRIs per kind compared with the base version.
     * @public
     */
    diff: __DocumentType | undefined;
    /**
     * Classes and properties of the base version the draft renamed or merged away.
     * @public
     */
    renamed: StudioRename[] | undefined;
    /**
     * Governed metrics linked to classes the draft removes. Empty for a caller whose grant declares
     * `allowedMetrics`; see `breakingMetricsHidden`.
     * @public
     */
    breakingMetrics: BreakingMetric[] | undefined;
    /**
     * True when the draft would break governed metrics that the caller's grant does not show; they are not in
     * `breakingMetrics`, and no count is given. Absent otherwise.
     * @public
     */
    breakingMetricsHidden?: boolean | undefined;
    /**
     * The code of `breakingMetricsError`, `METRICS_UNCHECKED`; absent when the metrics were checked.
     * @public
     */
    breakingMetricsErrorCode?: string | undefined;
    /**
     * Fixed message ("Breaking metrics could not be checked; the graph database may be unreachable.") when the metrics could not be checked, in which case `breakingMetrics` is empty; absent when they were.
     * @public
     */
    breakingMetricsError?: string | undefined;
    /**
     * The structured-query check of `GetStudioChecks`, limited to the terms the diff adds or changes, the classes the base version answers and the draft does not (an edit to another term can leave a parent unanswered), and the attributes and relationships the base version maps and the draft does not (a re-induced source can keep an attribute whose column it no longer maps); `mapsNoTable`, `removedMappedClasses` and `removedMappedProperties` are about the whole draft.
     * @public
     */
    structured: StudioStructuredCheck | undefined;
    /**
     * The namespace's competency questions, counted by the latest check of each on this draft.
     * @public
     */
    questions: StudioQuestionCoverage | undefined;
}
/**
 * @public
 */
export interface GetStudioChecksInput {
    /**
     * Namespace id.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Proposal id.
     * @public
     */
    proposalId: string | undefined;
}
/**
 * The governed metrics the draft would break.
 * @public
 */
export interface StudioMetricsCheck {
    /**
     * Breaking metrics. Empty for a caller whose grant declares `allowedMetrics`; see `hidden`.
     * @public
     */
    breaking?: BreakingMetric[] | undefined;
    /**
     * True when the draft would break governed metrics that the caller's grant does not show; they are not in
     * `breaking`, and no count is given. Absent otherwise.
     * @public
     */
    hidden?: boolean | undefined;
    /**
     * Why the section could not be checked; absent when it was.
     * @public
     */
    error?: string | undefined;
    /**
     * The code of `error`, `METRICS_UNCHECKED`; absent when it was checked.
     * @public
     */
    errorCode?: string | undefined;
}
/**
 * A column that an ontology mapping reads and the approved source catalog does not have.
 * @public
 */
export interface MissingMappedColumn {
    /**
     * The table: the mapping's `rr:tableName`, without its SQL quotes.
     * @public
     */
    table: string | undefined;
    /**
     * The column, without its SQL quotes.
     * @public
     */
    column: string | undefined;
    /**
     * IRIs of the classes and properties whose maps read the column, sorted.
     * @public
     */
    iris: string[] | undefined;
}
/**
 * The tables and columns the draft's mapping reads that the approved source catalog does not have, checked as the version publish checks them; a column is compared without its SQL quotes and case-insensitively.
 * @public
 */
export interface StudioTablesCheck {
    /**
     * False when the draft has no mapping to check.
     * @public
     */
    checked?: boolean | undefined;
    /**
     * Missing tables.
     * @public
     */
    missing?: string[] | undefined;
    /**
     * Mapped columns that the catalog does not have, in the tables it has, each with the terms that read it.
     * @public
     */
    missingColumns?: MissingMappedColumn[] | undefined;
    /**
     * Why the section could not be checked; absent when it was.
     * @public
     */
    error?: string | undefined;
    /**
     * The code of `error`, `TABLES_UNREADABLE`; absent when it was checked.
     * @public
     */
    errorCode?: string | undefined;
}
/**
 * The draft compared with the data outside it; each section is best effort.
 * @public
 */
export interface StudioDataChecks {
    /**
     * Source tables.
     * @public
     */
    tables: StudioTablesCheck | undefined;
    /**
     * Governed metrics.
     * @public
     */
    metrics: StudioMetricsCheck | undefined;
}
/**
 * Findings per severity, all of them counted.
 * @public
 */
export interface StudioFindingCounts {
    /**
     * Errors.
     * @public
     */
    error: number | undefined;
    /**
     * Warnings.
     * @public
     */
    warning: number | undefined;
    /**
     * Infos.
     * @public
     */
    info: number | undefined;
}
/**
 * One finding of the instant checks.
 * @public
 */
export interface StudioFinding {
    /**
     * `DANGLING_DOMAIN`, `DANGLING_RANGE`, `SUBCLASS_CYCLE`, `MISSING_LABEL`, `DUPLICATE_LABEL`, `ISOLATED_CLASS` or `DATATYPE_RANGE_NOT_DATATYPE`.
     * @public
     */
    code: string | undefined;
    /**
     * How serious it is.
     * @public
     */
    severity: StudioFindingSeverity | undefined;
    /**
     * What is wrong, naming the terms, in English.
     * @public
     */
    message: string | undefined;
    /**
     * The sentence of `message` as a code: `DANGLING_DOMAIN` (`property`, `domain`), `DANGLING_RANGE` (`property`, `range`), `UNKNOWN_DATATYPE_RANGE` (`property`, `range`: a range that is no datatype the designer accepts), `DATATYPE_RANGE_NOT_DATATYPE` (`property`, `range`), `SUBCLASS_CYCLE` (`classes`, their names joined by " -> "), `MISSING_LABEL` (`term`), `DUPLICATE_CLASS_LABEL`, `DUPLICATE_RELATIONSHIP_LABEL`, `DUPLICATE_ATTRIBUTE_LABEL` or `DUPLICATE_TERM_LABEL` (`count`, `label`), or `ISOLATED_CLASS` (`term`). Show `message` for a code you do not know.
     * @public
     */
    messageCode: string | undefined;
    /**
     * The values `messageCode` names, by placeholder.
     * @public
     */
    messageParams: Record<string, string> | undefined;
    /**
     * The IRIs involved, sorted.
     * @public
     */
    iris: string[] | undefined;
}
/**
 * The structural checks of the draft's TBox.
 * @public
 */
export interface StudioInstantChecks {
    /**
     * At most 200 findings, errors first.
     * @public
     */
    findings: StudioFinding[] | undefined;
    /**
     * Every finding counted.
     * @public
     */
    counts: StudioFindingCounts | undefined;
    /**
     * True when there were more than 200 findings.
     * @public
     */
    truncated: boolean | undefined;
}
/**
 * An attribute whose values a rule checks against a datatype other than the attribute's range in the draft.
 * @public
 */
export interface StudioRuleAttribute {
    /**
     * The attribute's IRI.
     * @public
     */
    iri: string | undefined;
    /**
     * Its label.
     * @public
     */
    label: string | undefined;
    /**
     * The datatype the rule checks its values against.
     * @public
     */
    datatype: string | undefined;
    /**
     * Its range in the draft.
     * @public
     */
    range: string | undefined;
}
/**
 * A term of the version the draft was built on that a rule names and the draft no longer has under that IRI.
 * @public
 */
export interface StudioRuleTerm {
    /**
     * The term's IRI.
     * @public
     */
    iri: string | undefined;
    /**
     * Its label in that version.
     * @public
     */
    label?: string | undefined;
    /**
     * Where the draft renamed or merged it; absent for a removed term.
     * @public
     */
    newIri?: string | undefined;
}
/**
 * A rule of Governance > Rules that names terms the draft removed or renamed, or checks a datatype other than the
 * attribute's range.
 * @public
 */
export interface StudioRuleFinding {
    /**
     * Rule id.
     * @public
     */
    ruleId: string | undefined;
    /**
     * Rule name.
     * @public
     */
    name: string | undefined;
    /**
     * The terms it names that the draft removed (`removed`), or renamed or merged (`renamed`).
     * @public
     */
    terms?: StudioRuleTerm[] | undefined;
    /**
     * The attributes whose values it checks against a datatype other than their range (`datatypes`).
     * @public
     */
    attributes?: StudioRuleAttribute[] | undefined;
}
/**
 * Rules of one kind.
 * @public
 */
export interface StudioRuleGroup {
    /**
     * Every rule of the kind, counted.
     * @public
     */
    count: number | undefined;
    /**
     * The first 100 of them.
     * @public
     */
    rules: StudioRuleFinding[] | undefined;
}
/**
 * The Active rules of Governance > Rules compared with the draft. A term is removed or renamed only when the version
 * the draft was built on has it, so a rule about the terms of another ontology of the namespace is not listed. A rule
 * is read by its class, the properties and classes its SHACL or spec names and the datatypes it checks; the SPARQL
 * of a rule is not read. Best effort, as a data section is: `error` says it could not be checked.
 * @public
 */
export interface StudioRulesCheck {
    /**
     * How many rules are Active.
     * @public
     */
    active?: number | undefined;
    /**
     * The rules that name terms the draft removed.
     * @public
     */
    removed?: StudioRuleGroup | undefined;
    /**
     * The rules that name terms the draft renamed or merged into another: they still name the old IRI.
     * @public
     */
    renamed?: StudioRuleGroup | undefined;
    /**
     * The rules that check an attribute's values against a datatype other than its range in the draft.
     * @public
     */
    datatypes?: StudioRuleGroup | undefined;
    /**
     * Why the section could not be checked ("The rules could not be checked."); absent when it was.
     * @public
     */
    error?: string | undefined;
    /**
     * The code of `error`, `RULES_UNCHECKED`; absent when it was checked.
     * @public
     */
    errorCode?: string | undefined;
}
/**
 * @public
 */
export interface GetStudioChecksOutput {
    /**
     * The revision checked.
     * @public
     */
    revision: number | undefined;
    /**
     * Structural findings.
     * @public
     */
    instant: StudioInstantChecks | undefined;
    /**
     * What structured queries cannot answer in the draft.
     * @public
     */
    structured: StudioStructuredCheck | undefined;
    /**
     * Comparison with the data.
     * @public
     */
    data: StudioDataChecks | undefined;
    /**
     * The Active rules compared with the draft.
     * @public
     */
    rules?: StudioRulesCheck | undefined;
}
/**
 * @public
 */
export interface GetStudioDraftInput {
    /**
     * Namespace id.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Proposal id.
     * @public
     */
    proposalId: string | undefined;
}
/**
 * Term counts of the draft.
 * @public
 */
export interface StudioDraftCounts {
    /**
     * Classes.
     * @public
     */
    classes: number | undefined;
    /**
     * Object properties.
     * @public
     */
    objectProperties: number | undefined;
    /**
     * Datatype properties.
     * @public
     */
    datatypeProperties: number | undefined;
    /**
     * R2RML TriplesMaps.
     * @public
     */
    triplesMaps: number | undefined;
}
/**
 * The state of a proposal's draft.
 * @public
 */
export interface GetStudioDraftOutput {
    /**
     * Proposal id.
     * @public
     */
    proposalId: string | undefined;
    /**
     * Proposal status (`pending`, `updated`, `accept_failed`, `accepting`, `accepted`, ...).
     * @public
     */
    status: string | undefined;
    /**
     * True while the proposal's status (`pending`, `updated` or `accept_failed`) allows edits.
     * @public
     */
    editable: boolean | undefined;
    /**
     * Current revision; every write names it as `expectedRevision`.
     * @public
     */
    revision: number | undefined;
    /**
     * Version the draft was built on; absent when there was none.
     * @public
     */
    baseVersion?: number | undefined;
    /**
     * Newest published version now; absent when there is none.
     * @public
     */
    headVersion?: number | undefined;
    /**
     * True when a newer version was published after the draft was built; accept needs a rebase first.
     * @public
     */
    rebaseRequired: boolean | undefined;
    /**
     * Ontology id the draft's versions belong to.
     * @public
     */
    ontologyId: string | undefined;
    /**
     * Term counts.
     * @public
     */
    counts: StudioDraftCounts | undefined;
    /**
     * True when a change set is in effect that undo would revert.
     * @public
     */
    canUndo: boolean | undefined;
    /**
     * True when an undone change set can be applied again.
     * @public
     */
    canRedo: boolean | undefined;
    /**
     * When the draft was opened.
     * @public
     */
    openedAt: string | undefined;
    /**
     * Who opened the draft.
     * @public
     */
    openedBy: string | undefined;
    /**
     * When the draft last changed.
     * @public
     */
    updatedAt: string | undefined;
    /**
     * Who last changed the draft.
     * @public
     */
    updatedBy: string | undefined;
}
/**
 * @public
 */
export interface GetStudioGraphInput {
    /**
     * Namespace id.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Proposal id.
     * @public
     */
    proposalId: string | undefined;
    /**
     * Class IRI to centre a focus view on; without it the most connected class is used above 150 classes.
     * @public
     */
    focus?: string | undefined;
}
/**
 * An edge between two class nodes.
 * @public
 */
export interface StudioGraphEdge {
    /**
     * Stable edge id.
     * @public
     */
    id: string | undefined;
    /**
     * Edge kind.
     * @public
     */
    kind: StudioEdgeKind | undefined;
    /**
     * Source class IRI (the child, or the property's domain).
     * @public
     */
    source: string | undefined;
    /**
     * Target class IRI (the parent, or the property's range).
     * @public
     */
    target: string | undefined;
    /**
     * Object property IRI (object-property edges only).
     * @public
     */
    iri?: string | undefined;
    /**
     * Object property label (object-property edges only).
     * @public
     */
    label?: string | undefined;
}
/**
 * A datatype property shown on its class node.
 * @public
 */
export interface StudioAttribute {
    /**
     * Property IRI.
     * @public
     */
    iri: string | undefined;
    /**
     * Property label.
     * @public
     */
    label: string | undefined;
    /**
     * XSD range IRI; absent when the property has none.
     * @public
     */
    range?: string | undefined;
}
/**
 * A class node of the draft graph.
 * @public
 */
export interface StudioGraphNode {
    /**
     * Class IRI.
     * @public
     */
    iri: string | undefined;
    /**
     * Class label.
     * @public
     */
    label: string | undefined;
    /**
     * True when the class is grounded to a reference ontology (`skos:exactMatch` / `closeMatch` outside the namespace).
     * @public
     */
    grounded: boolean | undefined;
    /**
     * True when the class is in the namespace's IRI space, so ops may change it.
     * @public
     */
    editable: boolean | undefined;
    /**
     * Its datatype properties, at most 100.
     * @public
     */
    attributes: StudioAttribute[] | undefined;
    /**
     * How many datatype properties it has.
     * @public
     */
    attributeCount: number | undefined;
}
/**
 * @public
 */
export interface GetStudioGraphOutput {
    /**
     * Revision shown.
     * @public
     */
    revision: number | undefined;
    /**
     * Full or focus view.
     * @public
     */
    mode: StudioGraphMode | undefined;
    /**
     * The class the focus view is centred on.
     * @public
     */
    focus?: string | undefined;
    /**
     * Classes in the whole draft.
     * @public
     */
    totalClasses: number | undefined;
    /**
     * True when the focus view hit its node limit.
     * @public
     */
    truncated: boolean | undefined;
    /**
     * Class nodes shown.
     * @public
     */
    nodes: StudioGraphNode[] | undefined;
    /**
     * Edges between the nodes shown.
     * @public
     */
    edges: StudioGraphEdge[] | undefined;
}
/**
 * @public
 */
export interface GetStudioTermInput {
    /**
     * Namespace id.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Proposal id.
     * @public
     */
    proposalId: string | undefined;
    /**
     * Term IRI (a query parameter: an IRI with `#` cannot travel in a path label).
     * @public
     */
    iri: string | undefined;
}
/**
 * A term named by another term (a parent, child, domain or range), with its label. The draft can name a term it does not declare, such as a parent from a reference ontology (FIBO) or an XSD datatype.
 * @public
 */
export interface StudioTermRef {
    /**
     * Term IRI.
     * @public
     */
    iri: string | undefined;
    /**
     * Term label (the IRI's tail when the draft does not declare the term).
     * @public
     */
    label: string | undefined;
    /**
     * True when the draft declares the term as a class or property, so `GetStudioTerm` can open it; false for an external term, which answers 404 `TermNotFound`.
     * @public
     */
    declared: boolean | undefined;
}
/**
 * One label of a term.
 * @public
 */
export interface StudioLabel {
    /**
     * Label text.
     * @public
     */
    value: string | undefined;
    /**
     * Language tag; absent for a plain label.
     * @public
     */
    lang?: string | undefined;
}
/**
 * An R2RML map of a term.
 * @public
 */
export interface StudioMapping {
    /**
     * TriplesMap IRI.
     * @public
     */
    triplesMap?: string | undefined;
    /**
     * Logical table name (classes).
     * @public
     */
    table?: string | undefined;
    /**
     * Mapped column (datatype properties).
     * @public
     */
    column?: string | undefined;
    /**
     * Parent TriplesMap of a join (object properties).
     * @public
     */
    parentTriplesMap?: string | undefined;
}
/**
 * A grounding of a class.
 * @public
 */
export interface StudioMatch {
    /**
     * Reference-ontology IRI.
     * @public
     */
    target: string | undefined;
    /**
     * Match kind.
     * @public
     */
    kind: StudioMatchKind | undefined;
}
/**
 * A property that uses a class as its domain (outgoing) or range (incoming).
 * @public
 */
export interface StudioTermProperty {
    /**
     * Property IRI.
     * @public
     */
    iri: string | undefined;
    /**
     * Property label.
     * @public
     */
    label: string | undefined;
    /**
     * Property kind.
     * @public
     */
    kind: StudioTermKind | undefined;
    /**
     * `outgoing` (the class is the domain) or `incoming` (the class is the range).
     * @public
     */
    direction: string | undefined;
    /**
     * The other end: the range of an outgoing property, the domain of an incoming one.
     * @public
     */
    other?: string | undefined;
    /**
     * Label of the other end.
     * @public
     */
    otherLabel?: string | undefined;
    /**
     * True when the draft declares the other end as a class or property (always false without one), so `GetStudioTerm` can open it; false for an external term such as an XSD datatype.
     * @public
     */
    otherDeclared: boolean | undefined;
}
/**
 * @public
 */
export interface GetStudioTermOutput {
    /**
     * Term IRI.
     * @public
     */
    iri: string | undefined;
    /**
     * Term kind.
     * @public
     */
    kind: StudioTermKind | undefined;
    /**
     * Main label.
     * @public
     */
    label: string | undefined;
    /**
     * Every `rdfs:label`.
     * @public
     */
    labels: StudioLabel[] | undefined;
    /**
     * `skos:altLabel` values.
     * @public
     */
    altLabels: string[] | undefined;
    /**
     * `rdfs:comment`.
     * @public
     */
    comment: string | undefined;
    /**
     * True when the term is in the namespace's IRI space.
     * @public
     */
    editable: boolean | undefined;
    /**
     * Named parents (classes).
     * @public
     */
    parents?: StudioTermRef[] | undefined;
    /**
     * Named children (classes).
     * @public
     */
    children?: StudioTermRef[] | undefined;
    /**
     * Groundings (classes).
     * @public
     */
    matches?: StudioMatch[] | undefined;
    /**
     * Properties using the class (classes).
     * @public
     */
    properties?: StudioTermProperty[] | undefined;
    /**
     * Domain classes (properties).
     * @public
     */
    domain?: StudioTermRef[] | undefined;
    /**
     * Range classes or datatype (properties).
     * @public
     */
    range?: StudioTermRef[] | undefined;
    /**
     * R2RML maps.
     * @public
     */
    mappings: StudioMapping[] | undefined;
    /**
     * True when structured queries answer the class (classes): it is mapped, a mapped class reaches it by a forward `rdfs:subClassOf`/`owl:equivalentClass` path, or it states `owl:equivalentClass` to a mapped class.
     * @public
     */
    structuredAnswered?: boolean | undefined;
}
/**
 * @public
 */
export interface ListStudioChangeSetsInput {
    /**
     * Namespace id.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Proposal id.
     * @public
     */
    proposalId: string | undefined;
    /**
     * Only change sets with this status.
     * @public
     */
    status?: StudioChangeSetStatus | undefined;
    /**
     * Pagination token from a previous response.
     * @public
     */
    nextToken?: string | undefined;
    /**
     * Maximum number of change sets to return in one page (default 20).
     * @public
     */
    maxResults?: number | undefined;
}
/**
 * Standard pagination output
 * @public
 */
export interface ListStudioChangeSetsOutput {
    /**
     * Opaque token for fetching the next page; absent when there are no more results.
     * @public
     */
    nextToken?: string | undefined;
    /**
     * Current revision of the draft. On every page.
     * @public
     */
    revision: number | undefined;
    /**
     * This page of change sets, oldest first.
     * @public
     */
    changeSets: StudioChangeSet[] | undefined;
}
/**
 * @public
 */
export interface ListStudioEventsInput {
    /**
     * Namespace id.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Proposal id.
     * @public
     */
    proposalId: string | undefined;
    /**
     * Only events with a larger seq (default 0: all).
     * @public
     */
    after?: number | undefined;
    /**
     * Maximum events (1-500, default 200).
     * @public
     */
    limit?: number | undefined;
}
/**
 * A competency question the assistant suggested; saved only when the user adds it.
 * @public
 */
export interface StudioSuggestedQuestion {
    /**
     * The question (1-1000 characters).
     * @public
     */
    text: string | undefined;
    /**
     * What a good answer looks like (at most 500 characters).
     * @public
     */
    expectation?: string | undefined;
}
/**
 * A term selected in the graph that a message is about.
 * @public
 */
export interface StudioSelectedTerm {
    /**
     * Term IRI.
     * @public
     */
    iri: string | undefined;
    /**
     * Term label.
     * @public
     */
    label: string | undefined;
    /**
     * Term kind.
     * @public
     */
    kind: StudioTermKind | undefined;
}
/**
 * One step of the chat. `type` decides which of the optional fields are set.
 * @public
 */
export interface StudioChatEvent {
    /**
     * Position in the chat; increases across all turns of the proposal.
     * @public
     */
    seq: number | undefined;
    /**
     * The turn it belongs to.
     * @public
     */
    turnId: string | undefined;
    /**
     * Event kind.
     * @public
     */
    type: StudioChatEventType | undefined;
    /**
     * When it was written.
     * @public
     */
    at?: string | undefined;
    /**
     * The message, the assistant's text while it worked, or its answer (Markdown).
     * @public
     */
    text?: string | undefined;
    /**
     * Who sent the message (`user_message`).
     * @public
     */
    author?: string | undefined;
    /**
     * The terms selected when the message was sent (`user_message`).
     * @public
     */
    selection?: StudioSelectedTerm[] | undefined;
    /**
     * Tool name (`tool_call`, `tool_result`).
     * @public
     */
    tool?: string | undefined;
    /**
     * One-line summary of the tool's arguments (`tool_call`).
     * @public
     */
    input?: string | undefined;
    /**
     * `success` or `error` for a `tool_result`; the turn's status for `turn_ended`.
     * @public
     */
    status?: string | undefined;
    /**
     * One-line account of a tool's result (`tool_result`).
     * @public
     */
    summary?: string | undefined;
    /**
     * The proposed change set (`change_set`).
     * @public
     */
    changeSetId?: string | undefined;
    /**
     * One line per op of the proposed change set (`change_set`), in English.
     * @public
     */
    opSummaries?: string[] | undefined;
    /**
     * The lines of `opSummaries` as codes with their values, in the same order, with the codes of `StudioHistoryEntry` `summaryMessages` (`change_set`). Absent for an event written before the codes.
     * @public
     */
    opSummaryMessages?: StudioMessage[] | undefined;
    /**
     * Why the turn ended limited or failed (`turn_ended`), in English.
     * @public
     */
    message?: string | undefined;
    /**
     * The sentence of `message` as a code (`turn_ended`). With status `limited`: `TURN_LIMITED` (the turn reached its tool or time budget), `MESSAGE_BLOCKED` (the content filter blocked the message or the terms sent with it, so the assistant did not answer) or `QUESTION_BLOCKED` (the content filter blocked the competency question of a check, so the assistant did not check it). With status `failed`: `TURN_FAILED` (the turn stopped on an error) or `TURN_STOPPED` (its worker stopped without ending it). Show `message` for a code you do not know. Absent for a completed turn, and for an event written before the codes.
     * @public
     */
    messageCode?: string | undefined;
    /**
     * Query language (`query`).
     * @public
     */
    language?: StudioQueryLanguage | undefined;
    /**
     * What the query read (`query`).
     * @public
     */
    target?: StudioQueryTarget | undefined;
    /**
     * The query text (`query`).
     * @public
     */
    query?: string | undefined;
    /**
     * Rows the query returned, at most 1,000 (`query`).
     * @public
     */
    rowCount?: number | undefined;
    /**
     * The suggested questions, 1 to 5, none of them one the namespace had when they were suggested (`question_suggestions`).
     * @public
     */
    questions?: StudioSuggestedQuestion[] | undefined;
    /**
     * True on a `user_message`, `thinking`, `tool_call`, `tool_result`, `query`, `answer` or `question_suggestions`
     * event when the caller's grant declares `allowedMetrics` and the turn ran with the governed metrics shown, or
     * before turns recorded it: what its sender and the assistant wrote may name them, so its `text`, `input`,
     * `summary` or `query` is empty, or its `questions` list. Absent otherwise.
     * @public
     */
    withheld?: boolean | undefined;
}
/**
 * An assistant turn: one message and the work on it.
 * @public
 */
export interface StudioTurn {
    /**
     * Turn id.
     * @public
     */
    turnId: string | undefined;
    /**
     * Turn status.
     * @public
     */
    status: StudioTurnStatus | undefined;
    /**
     * Who sent the message.
     * @public
     */
    author?: string | undefined;
    /**
     * When it started.
     * @public
     */
    startedAt?: string | undefined;
    /**
     * When it ended; absent while it runs.
     * @public
     */
    endedAt?: string | undefined;
}
/**
 * @public
 */
export interface ListStudioEventsOutput {
    /**
     * Events, oldest first.
     * @public
     */
    events: StudioChatEvent[] | undefined;
    /**
     * Seq of the newest event of the chat.
     * @public
     */
    lastSeq: number | undefined;
    /**
     * True when more events follow the ones returned; ask again after the last seq.
     * @public
     */
    more: boolean | undefined;
    /**
     * The newest turn; absent before the first message.
     * @public
     */
    turn?: StudioTurn | undefined;
}
/**
 * @public
 */
export interface ListStudioHistoryInput {
    /**
     * Namespace id.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Proposal id.
     * @public
     */
    proposalId: string | undefined;
    /**
     * Pagination token from a previous response.
     * @public
     */
    nextToken?: string | undefined;
    /**
     * Maximum number of entries to return in one page (default 50).
     * @public
     */
    maxResults?: number | undefined;
}
/**
 * One revision in the change history.
 * @public
 */
export interface StudioHistoryEntry {
    /**
     * Revision number.
     * @public
     */
    revision: number | undefined;
    /**
     * What produced it.
     * @public
     */
    kind: StudioChangeKind | undefined;
    /**
     * Whether it is a direct edit or an applied assistant change set.
     * @public
     */
    source: StudioChangeSource | undefined;
    /**
     * The assistant's reason, for an applied change set; null when `rationaleWithheld`.
     * @public
     */
    rationale?: string | undefined;
    /**
     * True when the caller's grant declares `allowedMetrics` and the turn that proposed the applied change set ran
     * with the governed metrics shown, or before turns recorded it: the reason may name them. Absent otherwise.
     * @public
     */
    rationaleWithheld?: boolean | undefined;
    /**
     * The applied change set, for an assistant revision.
     * @public
     */
    changeSetId?: string | undefined;
    /**
     * Who made it (for an assistant revision, who applied it).
     * @public
     */
    author?: string | undefined;
    /**
     * When.
     * @public
     */
    at?: string | undefined;
    /**
     * One line per op, in English.
     * @public
     */
    summary: string[] | undefined;
    /**
     * The lines of `summary` as codes with their values, in the same order: at most the first 100. Absent for a revision written before the codes, which has only `summary`. The first line of an open, undo or rebase is `OPENED_DRAFT` (`version`), `OPENED_DRAFT_NO_VERSION`, `UNDID_REVISION` (`revision`), `REBASED` (`version`) or `REBASED_NO_VERSION`. Each op has one: `ADD_CLASS` (`label`), `SET_LABEL` (`term`, `label`), `SET_COMMENT` (`term`), `CHANGE_IRI` (`term`, `newTerm`), `DELETE_CLASS_DETACH` or `DELETE_CLASS_DELETE` (`term`), `MERGE_CLASSES` (`source`, `target`), `ADD_PARENT` or `REMOVE_PARENT` (`term`, `parent`), `ADD_OBJECT_PROPERTY` (`label`, `domain`, `range`), `ADD_DATATYPE_PROPERTY` (`label`, `domain`), `UPDATE_PROPERTY` (`fields`, the changed ones among `domain`, `range`, `label` and `comment` joined by ", ", with an attribute's range named `datatype` except in lines written before; `term`), `DELETE_PROPERTY` (`term`), `REMOVE_MATCH` (`term`), `SET_EXACT_MATCH` or `SET_CLOSE_MATCH` (`term`, `target`), `REPLACE_DATATYPE` (`old`, `new`) or `RESTORE_TRIPLES`. Show the line of `summary` for a code you do not know.
     * @public
     */
    summaryMessages?: StudioMessage[] | undefined;
    /**
     * Ops in the change set.
     * @public
     */
    opCount: number | undefined;
    /**
     * The revision an undo or redo acted on.
     * @public
     */
    target?: number | undefined;
    /**
     * Warnings recorded with it, in English.
     * @public
     */
    warnings: string[] | undefined;
    /**
     * The lines of `warnings` as codes with their values, in the same order: at most the first 100, with the codes of `StudioChangeView` `warningMessages`. Absent for a revision written before the codes, which has only `warnings`.
     * @public
     */
    warningMessages?: StudioMessage[] | undefined;
    /**
     * True when its change set is in effect (undo would revert it).
     * @public
     */
    active: boolean | undefined;
    /**
     * True when it was undone and can be redone.
     * @public
     */
    undone: boolean | undefined;
}
/**
 * Standard pagination output
 * @public
 */
export interface ListStudioHistoryOutput {
    /**
     * Opaque token for fetching the next page; absent when there are no more results.
     * @public
     */
    nextToken?: string | undefined;
    /**
     * Current revision. On every page.
     * @public
     */
    revision: number | undefined;
    /**
     * This page of entries, newest first.
     * @public
     */
    entries: StudioHistoryEntry[] | undefined;
    /**
     * True when undo would revert a change set. On every page.
     * @public
     */
    canUndo: boolean | undefined;
    /**
     * True when redo would apply an undone change set. On every page.
     * @public
     */
    canRedo: boolean | undefined;
}
/**
 * @public
 */
export interface ListStudioQuestionsInput {
    /**
     * Namespace id.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Pagination token from a previous response.
     * @public
     */
    nextToken?: string | undefined;
    /**
     * Maximum number of questions to return in one page (default 50).
     * @public
     */
    maxResults?: number | undefined;
}
/**
 * One cell of a result row.
 * @public
 */
export interface StudioQueryCell {
    /**
     * Kind.
     * @public
     */
    type: StudioQueryCellType | undefined;
    /**
     * The IRI, the lexical form, the blank node label or the JSON value.
     * @public
     */
    value: string | undefined;
    /**
     * Datatype IRI of a typed literal.
     * @public
     */
    datatype?: string | undefined;
    /**
     * Language tag of a literal.
     * @public
     */
    lang?: string | undefined;
}
/**
 * The latest check of a competency question.
 * @public
 */
export interface StudioQuestionCheck {
    /**
     * The proposal whose draft was checked.
     * @public
     */
    proposalId: string | undefined;
    /**
     * The revision checked.
     * @public
     */
    revision: number | undefined;
    /**
     * The verdict; `answerable` only when the server's rerun of the query returned rows.
     * @public
     */
    status: StudioQuestionStatus | undefined;
    /**
     * The SPARQL query that answers the question; absent for `not_expressible`, and null when `withheld`.
     * @public
     */
    query?: string | undefined;
    /**
     * Rows the query returned.
     * @public
     */
    rowCount: number | undefined;
    /**
     * True when the query matched more rows than a query returns (1,000), so `rowCount` is that cap. Absent
     * otherwise.
     * @public
     */
    truncated?: boolean | undefined;
    /**
     * The first rows (at most 5); empty when `withheld`, as they can echo the query's literals.
     * @public
     */
    sample: (StudioQueryCell | null)[][] | undefined;
    /**
     * The assistant's explanation; null when `withheld`.
     * @public
     */
    explanation?: string | undefined;
    /**
     * For `not_expressible`, the change set of this proposal that the check's turn proposed to make the question
     * expressible, the latest one when it proposed several. Absent otherwise.
     * @public
     */
    changeSetId?: string | undefined;
    /**
     * When it was checked.
     * @public
     */
    checkedAt: string | undefined;
    /**
     * True when the caller's grant declares `allowedMetrics` and the turn that checked it ran with the governed
     * metrics shown, or before turns recorded it: `query`, `explanation` and `sample` may name them; the first two
     * are null and `sample` is empty. Absent otherwise.
     * @public
     */
    withheld?: boolean | undefined;
}
/**
 * A competency question of the namespace.
 * @public
 */
export interface StudioQuestion {
    /**
     * Question id.
     * @public
     */
    questionId: string | undefined;
    /**
     * The question.
     * @public
     */
    text: string | undefined;
    /**
     * What a good answer looks like.
     * @public
     */
    expectation?: string | undefined;
    /**
     * The latest check; cleared when the text changes.
     * @public
     */
    lastCheck?: StudioQuestionCheck | undefined;
    /**
     * When it was created.
     * @public
     */
    createdAt?: string | undefined;
    /**
     * When it was last saved.
     * @public
     */
    updatedAt?: string | undefined;
    /**
     * Who saved it last.
     * @public
     */
    updatedBy?: string | undefined;
}
/**
 * Standard pagination output
 * @public
 */
export interface ListStudioQuestionsOutput {
    /**
     * Opaque token for fetching the next page; absent when there are no more results.
     * @public
     */
    nextToken?: string | undefined;
    /**
     * This page of questions, oldest first.
     * @public
     */
    questions: StudioQuestion[] | undefined;
}
/**
 * @public
 */
export interface OpenStudioDraftInput {
    /**
     * Namespace id.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Proposal id.
     * @public
     */
    proposalId: string | undefined;
}
/**
 * The state of a proposal's draft.
 * @public
 */
export interface OpenStudioDraftOutput {
    /**
     * Proposal id.
     * @public
     */
    proposalId: string | undefined;
    /**
     * Proposal status (`pending`, `updated`, `accept_failed`, `accepting`, `accepted`, ...).
     * @public
     */
    status: string | undefined;
    /**
     * True while the proposal's status (`pending`, `updated` or `accept_failed`) allows edits.
     * @public
     */
    editable: boolean | undefined;
    /**
     * Current revision; every write names it as `expectedRevision`.
     * @public
     */
    revision: number | undefined;
    /**
     * Version the draft was built on; absent when there was none.
     * @public
     */
    baseVersion?: number | undefined;
    /**
     * Newest published version now; absent when there is none.
     * @public
     */
    headVersion?: number | undefined;
    /**
     * True when a newer version was published after the draft was built; accept needs a rebase first.
     * @public
     */
    rebaseRequired: boolean | undefined;
    /**
     * Ontology id the draft's versions belong to.
     * @public
     */
    ontologyId: string | undefined;
    /**
     * Term counts.
     * @public
     */
    counts: StudioDraftCounts | undefined;
    /**
     * True when a change set is in effect that undo would revert.
     * @public
     */
    canUndo: boolean | undefined;
    /**
     * True when an undone change set can be applied again.
     * @public
     */
    canRedo: boolean | undefined;
    /**
     * When the draft was opened.
     * @public
     */
    openedAt: string | undefined;
    /**
     * Who opened the draft.
     * @public
     */
    openedBy: string | undefined;
    /**
     * When the draft last changed.
     * @public
     */
    updatedAt: string | undefined;
    /**
     * Who last changed the draft.
     * @public
     */
    updatedBy: string | undefined;
}
/**
 * @public
 */
export interface PreviewStudioChangeSetInput {
    /**
     * Namespace id.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Proposal id.
     * @public
     */
    proposalId: string | undefined;
    /**
     * Change set id.
     * @public
     */
    changeSetId: string | undefined;
    /**
     * The ops to preview, comma-separated (`0,2,3`); all of them when absent.
     * @public
     */
    opIndexes?: string | undefined;
    /**
     * Class IRI the graph on screen is focused on.
     * @public
     */
    focus?: string | undefined;
}
/**
 * Why the selected ops of a change set do not apply.
 * @public
 */
export interface StudioPreviewError {
    /**
     * What failed.
     * @public
     */
    message: string | undefined;
    /**
     * Index of the op that failed, in the change set.
     * @public
     */
    opIndex: number | undefined;
}
/**
 * An edge of a change set preview.
 * @public
 */
export interface StudioPreviewEdge {
    /**
     * Stable edge id.
     * @public
     */
    id: string | undefined;
    /**
     * Edge kind.
     * @public
     */
    kind: StudioEdgeKind | undefined;
    /**
     * Source class IRI (the child, or the property's domain).
     * @public
     */
    source: string | undefined;
    /**
     * Target class IRI (the parent, or the property's range).
     * @public
     */
    target: string | undefined;
    /**
     * Object property IRI (object-property edges only).
     * @public
     */
    iri?: string | undefined;
    /**
     * Object property label (object-property edges only).
     * @public
     */
    label?: string | undefined;
    /**
     * What the change set does to the edge; absent when nothing.
     * @public
     */
    preview?: StudioPreviewMark | undefined;
}
/**
 * A class node of a change set preview.
 * @public
 */
export interface StudioPreviewNode {
    /**
     * Class IRI.
     * @public
     */
    iri: string | undefined;
    /**
     * Class label.
     * @public
     */
    label: string | undefined;
    /**
     * True when the class is grounded to a reference ontology (`skos:exactMatch` / `closeMatch` outside the namespace).
     * @public
     */
    grounded: boolean | undefined;
    /**
     * True when the class is in the namespace's IRI space, so ops may change it.
     * @public
     */
    editable: boolean | undefined;
    /**
     * Its datatype properties, at most 100.
     * @public
     */
    attributes: StudioAttribute[] | undefined;
    /**
     * How many datatype properties it has.
     * @public
     */
    attributeCount: number | undefined;
    /**
     * What the change set does to the class; absent when nothing.
     * @public
     */
    preview?: StudioPreviewMark | undefined;
}
/**
 * The graph after a change set, with what it adds, changes and removes marked.
 * @public
 */
export interface StudioPreviewGraph {
    /**
     * Revision the change set was run on.
     * @public
     */
    revision: number | undefined;
    /**
     * Full or focus view, as `GetStudioGraph` decides it for the draft after the change set.
     * @public
     */
    mode: StudioGraphMode | undefined;
    /**
     * The class the focus view is centred on.
     * @public
     */
    focus?: string | undefined;
    /**
     * Classes in the whole draft after the change set.
     * @public
     */
    totalClasses: number | undefined;
    /**
     * True when the focus view hit its node limit.
     * @public
     */
    truncated: boolean | undefined;
    /**
     * Class nodes, the ones the change set removes included.
     * @public
     */
    nodes: StudioPreviewNode[] | undefined;
    /**
     * Edges between them, the ones the change set removes included.
     * @public
     */
    edges: StudioPreviewEdge[] | undefined;
}
/**
 * @public
 */
export interface PreviewStudioChangeSetOutput {
    /**
     * Revision the ops were run on.
     * @public
     */
    revision: number | undefined;
    /**
     * Change set id.
     * @public
     */
    changeSetId: string | undefined;
    /**
     * The ops run, ascending.
     * @public
     */
    opIndexes: number[] | undefined;
    /**
     * True when the ops apply to the current revision.
     * @public
     */
    applies: boolean | undefined;
    /**
     * Why they do not apply; absent when they do.
     * @public
     */
    error?: StudioPreviewError | undefined;
    /**
     * Warnings of the dry run.
     * @public
     */
    warnings: string[] | undefined;
    /**
     * IRIs the ops would mint.
     * @public
     */
    created: string[] | undefined;
    /**
     * Added, removed and changed IRIs per kind; absent when the ops do not apply.
     * @public
     */
    diff?: __DocumentType | undefined;
    /**
     * The graph after the ops; absent when they do not apply.
     * @public
     */
    graph?: StudioPreviewGraph | undefined;
}
/**
 * @public
 */
export interface PutStudioQuestionInput {
    /**
     * Namespace id.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Question id, minted by the client.
     * @public
     */
    questionId: string | undefined;
    /**
     * The question (1-1000 characters).
     * @public
     */
    text: string | undefined;
    /**
     * What a good answer looks like (at most 500 characters); an empty one removes it.
     * @public
     */
    expectation?: string | undefined;
}
/**
 * The fields of a competency question.
 * @public
 */
export interface PutStudioQuestionOutput {
    /**
     * Question id.
     * @public
     */
    questionId: string | undefined;
    /**
     * The question.
     * @public
     */
    text: string | undefined;
    /**
     * What a good answer looks like.
     * @public
     */
    expectation?: string | undefined;
    /**
     * The latest check; cleared when the text changes.
     * @public
     */
    lastCheck?: StudioQuestionCheck | undefined;
    /**
     * When it was created.
     * @public
     */
    createdAt?: string | undefined;
    /**
     * When it was last saved.
     * @public
     */
    updatedAt?: string | undefined;
    /**
     * Who saved it last.
     * @public
     */
    updatedBy?: string | undefined;
}
/**
 * @public
 */
export interface RebaseStudioDraftInput {
    /**
     * Namespace id.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Proposal id.
     * @public
     */
    proposalId: string | undefined;
    /**
     * The revision on screen.
     * @public
     */
    expectedRevision: number | undefined;
    /**
     * Op ids (`"\{revision\}:\{index\}"`) not to replay, at most 1000.
     * @public
     */
    skipOps?: string[] | undefined;
}
/**
 * @public
 */
export interface RebaseStudioDraftOutput {
    /**
     * The new revision.
     * @public
     */
    revision: number | undefined;
    /**
     * The version the draft is now built on.
     * @public
     */
    baseVersion?: number | undefined;
    /**
     * Ops replayed.
     * @public
     */
    replayed: number | undefined;
    /**
     * Op ids skipped.
     * @public
     */
    skipped: string[] | undefined;
    /**
     * True when undo would revert the replayed ops.
     * @public
     */
    canUndo: boolean | undefined;
    /**
     * Always false: a rebase clears redo.
     * @public
     */
    canRedo: boolean | undefined;
}
/**
 * @public
 */
export interface RedoStudioChangeInput {
    /**
     * Namespace id.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Proposal id.
     * @public
     */
    proposalId: string | undefined;
    /**
     * The revision on screen.
     * @public
     */
    expectedRevision: number | undefined;
}
/**
 * The result of a write to the draft.
 * @public
 */
export interface RedoStudioChangeOutput {
    /**
     * The new revision (the current one for a dry run).
     * @public
     */
    revision: number | undefined;
    /**
     * True when nothing was stored.
     * @public
     */
    dryRun: boolean | undefined;
    /**
     * Warnings such as duplicate labels, a merge of classes mapped from different tables, or a mapped property whose domain or range moved to a parent class, in English.
     * @public
     */
    warnings: string[] | undefined;
    /**
     * The lines of `warnings` as codes with their values, in the same order: at most the first 100. The codes: `MERGE_MAPPED_TABLES` (`source`, `target`, `sourceTables`, `targetTables`: the tables of each class joined by ", "), `DOMAIN_ON_PARENT_TABLE` (`property`, `tables`, `domain`, `mappedClass`) or `DOMAIN_ON_PARENT_MAP` (`property`, `map`, `domain`, `mappedClass`) for a mapped property whose domain moved to a parent class, `RANGE_ON_PARENT` (`property`, `mappedClass`, `range`) for a relationship whose range moved to a parent of the class it joins, `RANGE_UNCONFIRMED` (`property`, `range`) for a range an IRI template cannot confirm, `DOMAIN_GIVEN_BACK_TABLE` (`deleted`, `property`, `tables`, `classes`) or `DOMAIN_GIVEN_BACK_MAP` (`deleted`, `property`, `map`, `classes`) and `RANGE_GIVEN_BACK` (`deleted`, `property`, `classes`) for a mapped property whose domain or range was a deleted parent and is now the classes its mapping reads, and `ANOTHER_CLASS_LABELLED`, `ANOTHER_RELATIONSHIP_LABELLED` or `ANOTHER_ATTRIBUTE_LABELLED` (`label`, `iri`) for a duplicate label. Show the line of `warnings` for a code you do not know.
     * @public
     */
    warningMessages?: StudioMessage[] | undefined;
    /**
     * IRIs the change set minted, in op order.
     * @public
     */
    created: string[] | undefined;
    /**
     * Added, removed and changed IRIs per kind (`classes`, `objectProperties`, `datatypeProperties`).
     * @public
     */
    diff: __DocumentType | undefined;
    /**
     * True when a change set is in effect that undo would revert.
     * @public
     */
    canUndo: boolean | undefined;
    /**
     * True when an undone change set can be applied again.
     * @public
     */
    canRedo: boolean | undefined;
}
/**
 * @public
 */
export interface RunStudioQueryInput {
    /**
     * Namespace id.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Proposal id.
     * @public
     */
    proposalId: string | undefined;
    /**
     * `sparql` goes with `draft`, `cypher` with `lexical`.
     * @public
     */
    language: StudioQueryLanguage | undefined;
    /**
     * What the query reads.
     * @public
     */
    target: StudioQueryTarget | undefined;
    /**
     * The query (at most 20,000 characters).
     * @public
     */
    query: string | undefined;
}
/**
 * @public
 */
export interface RunStudioQueryOutput {
    /**
     * Query language.
     * @public
     */
    language: StudioQueryLanguage | undefined;
    /**
     * What the query read.
     * @public
     */
    target: StudioQueryTarget | undefined;
    /**
     * The draft revision the query read.
     * @public
     */
    revision: number | undefined;
    /**
     * `SELECT`, `ASK`, `CONSTRUCT` or `DESCRIBE` for SPARQL; `MATCH` for Cypher.
     * @public
     */
    form: string | undefined;
    /**
     * Column names; `result` for `ASK`.
     * @public
     */
    columns: string[] | undefined;
    /**
     * At most 1,000 rows.
     * @public
     */
    rows: (StudioQueryCell | null)[][] | undefined;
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
     * Time the server spent, in milliseconds.
     * @public
     */
    elapsedMs: number | undefined;
}
/**
 * @public
 */
export interface SearchStudioTermsInput {
    /**
     * Namespace id.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Proposal id.
     * @public
     */
    proposalId: string | undefined;
    /**
     * Text to find in labels and IRI tails (case-insensitive), 1-200 characters.
     * @public
     */
    q: string | undefined;
    /**
     * Only terms of this kind.
     * @public
     */
    kind?: StudioTermKind | undefined;
    /**
     * Maximum hits (1-50, default 20).
     * @public
     */
    limit?: number | undefined;
}
/**
 * A search hit.
 * @public
 */
export interface StudioTermHit {
    /**
     * Term IRI.
     * @public
     */
    iri: string | undefined;
    /**
     * Term label.
     * @public
     */
    label: string | undefined;
    /**
     * Term kind.
     * @public
     */
    kind: StudioTermKind | undefined;
}
/**
 * @public
 */
export interface SearchStudioTermsOutput {
    /**
     * Revision searched.
     * @public
     */
    revision: number | undefined;
    /**
     * Hits, best first.
     * @public
     */
    terms: StudioTermHit[] | undefined;
}
/**
 * @public
 */
export interface SendStudioMessageInput {
    /**
     * Namespace id.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Proposal id.
     * @public
     */
    proposalId: string | undefined;
    /**
     * The message (1-4000 characters once leading and trailing white space is removed).
     * @public
     */
    text: string | undefined;
    /**
     * IRIs selected in the graph that the message is about (at most 20); the ones the draft does not declare are dropped.
     * @public
     */
    selection?: string[] | undefined;
    /**
     * Optional idempotency token. A retry within 24 hours with the same
     * token and the same message returns the original turn instead of
     * starting a second one when the governed metrics are hidden from the
     * caller now as they were from that turn, or shown now as they were
     * then; otherwise, as with a different message, it is rejected with a
     * 409. After 24 hours the token starts a new turn.
     * @public
     */
    clientToken?: string | undefined;
}
/**
 * @public
 */
export interface SendStudioMessageOutput {
    /**
     * The turn that answers the message.
     * @public
     */
    turnId: string | undefined;
    /**
     * Seq of the message's event.
     * @public
     */
    seq: number | undefined;
}
/**
 * @public
 */
export interface SuggestStudioQuestionsInput {
    /**
     * Namespace id.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Proposal id.
     * @public
     */
    proposalId: string | undefined;
}
/**
 * @public
 */
export interface SuggestStudioQuestionsOutput {
    /**
     * The turn that suggests the questions.
     * @public
     */
    turnId: string | undefined;
    /**
     * Seq of the turn's first event.
     * @public
     */
    seq: number | undefined;
}
/**
 * @public
 */
export interface UndoStudioChangeInput {
    /**
     * Namespace id.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Proposal id.
     * @public
     */
    proposalId: string | undefined;
    /**
     * The revision on screen.
     * @public
     */
    expectedRevision: number | undefined;
}
/**
 * The result of a write to the draft.
 * @public
 */
export interface UndoStudioChangeOutput {
    /**
     * The new revision (the current one for a dry run).
     * @public
     */
    revision: number | undefined;
    /**
     * True when nothing was stored.
     * @public
     */
    dryRun: boolean | undefined;
    /**
     * Warnings such as duplicate labels, a merge of classes mapped from different tables, or a mapped property whose domain or range moved to a parent class, in English.
     * @public
     */
    warnings: string[] | undefined;
    /**
     * The lines of `warnings` as codes with their values, in the same order: at most the first 100. The codes: `MERGE_MAPPED_TABLES` (`source`, `target`, `sourceTables`, `targetTables`: the tables of each class joined by ", "), `DOMAIN_ON_PARENT_TABLE` (`property`, `tables`, `domain`, `mappedClass`) or `DOMAIN_ON_PARENT_MAP` (`property`, `map`, `domain`, `mappedClass`) for a mapped property whose domain moved to a parent class, `RANGE_ON_PARENT` (`property`, `mappedClass`, `range`) for a relationship whose range moved to a parent of the class it joins, `RANGE_UNCONFIRMED` (`property`, `range`) for a range an IRI template cannot confirm, `DOMAIN_GIVEN_BACK_TABLE` (`deleted`, `property`, `tables`, `classes`) or `DOMAIN_GIVEN_BACK_MAP` (`deleted`, `property`, `map`, `classes`) and `RANGE_GIVEN_BACK` (`deleted`, `property`, `classes`) for a mapped property whose domain or range was a deleted parent and is now the classes its mapping reads, and `ANOTHER_CLASS_LABELLED`, `ANOTHER_RELATIONSHIP_LABELLED` or `ANOTHER_ATTRIBUTE_LABELLED` (`label`, `iri`) for a duplicate label. Show the line of `warnings` for a code you do not know.
     * @public
     */
    warningMessages?: StudioMessage[] | undefined;
    /**
     * IRIs the change set minted, in op order.
     * @public
     */
    created: string[] | undefined;
    /**
     * Added, removed and changed IRIs per kind (`classes`, `objectProperties`, `datatypeProperties`).
     * @public
     */
    diff: __DocumentType | undefined;
    /**
     * True when a change set is in effect that undo would revert.
     * @public
     */
    canUndo: boolean | undefined;
    /**
     * True when an undone change set can be applied again.
     * @public
     */
    canRedo: boolean | undefined;
}
/**
 * Filter criteria selecting which metrics a bulk delete should remove.
 * @public
 */
export interface BulkDeleteFilter {
    /**
     * Delete all metrics with this data source ID.
     * @public
     */
    dataSourceId?: string | undefined;
    /**
     * Delete all metrics with this source table.
     * @public
     */
    sourceTable?: string | undefined;
    /**
     * Delete all metrics whose name matches this prefix.
     * @public
     */
    namePrefix?: string | undefined;
}
/**
 * @public
 */
export interface BulkDeleteMetricsInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Explicit list of metric names to delete. Mutually exclusive with filter.
     * @public
     */
    names?: string[] | undefined;
    /**
     * Filter criteria — deletes all metrics matching the filter.
     * Mutually exclusive with names.
     * @public
     */
    filter?: BulkDeleteFilter | undefined;
    /**
     * Delete every metric in the namespace (used by namespace deletion).
     * Mutually exclusive with names and filter.
     * @public
     */
    deleteAll?: boolean | undefined;
    /**
     * `metrics`: the `MetricDefinition` shape, raw SQL metrics only (v0.3.11). `models`: `Metric` only, every kind. Absent: both
     * members, every kind.
     * @public
     */
    view?: MetricView | undefined;
}
/**
 * @public
 */
export interface BulkDeleteMetricsOutput {
    /**
     * Number of metrics deleted.
     * @public
     */
    deleted: number | undefined;
    /**
     * Metric names that were not found (from names list).
     * @public
     */
    notFound?: string[] | undefined;
}
/**
 * One query-time filter (Cube's idiom): `dimension operator values`.
 *
 * `equals` with several values means any of them (IN), `notEquals` none of them (NOT IN), and
 * `gt`, `gte`, `lt` and `lte` take exactly one value. `notEquals` never matches a member that has no
 * value for the field. The list holds 1 to 50 values, counted as submitted: `[5, 5]` is two values,
 * and 51 copies of one value are refused. The checks run in this order on every layer, each
 * step across all of a call's filters before the next, by one shared validator:
 * 1. shape (an empty list, a non-list, a nested list, a null value, an operator that is a list or an object:
 *    `invalid_shape`);
 * 2. field (an undeclared or non-filterable dimension: `undeclared_filter`, whatever the value);
 * 3. operator (a non-string: `invalid_type`; any other string: `not_in_enum`; a comparison with other than
 *    one value: `invalid_shape`; more than 50 values: `unsupported_composition`), each of the three across all
 *    filters before the next;
 * 4. each value's type against the field's datatype, with no coercion (`"5"` is not 5, `2.0` is no integer,
 *    booleans take only JSON true and false, NaN and infinities are refused, a date or time must parse as its
 *    field's type, a decimal takes at most the field's declared scale: `invalid_type`);
 * 5. the field's `allowedValues`, when it declares them (`not_in_enum`); numbers compare by value, as exact
 *    decimals, so `100.00` is the allowed `100`.
 * So a later filter's undeclared dimension is refused before an earlier filter's value type, and a filter-only
 * read whose dimension is undeclared is `undeclared_filter`.
 * The request's shape, its metric and entity, and its segments are checked before any filter, and a field
 * is filterable only when declared so, entity dimension or not. The legacy form `field op value` (op exactly
 * `eq`..`lte`, case-sensitive) is still accepted as one
 * value; a filter that mixes the two forms is `invalid_shape`, and an unknown member `undeclared_field`.
 * Filters are AND-ed outside the segment group; OR across fields is not served. A count or members read
 * may name no segment when a filter is on the entity's own dimensions; with neither segments nor filters
 * it is `unsupported_composition`.
 * @public
 */
export interface EvaluateFilter {
    /**
     * Field reference, `dataset.field`; it must be declared filterable and, when the metric lists
     * `allowedFilters`, be in that list (otherwise `undeclared_filter`).
     * @public
     */
    dimension?: string | undefined;
    /**
     * A filter's comparison. Case-sensitive; anything else is `not_in_enum`.
     * @public
     */
    operator?: EvaluateFilterOperator | undefined;
    /**
     * 1 to 50 strings, numbers or booleans, each of the field's declared type with no conversion. Dates and times
     * are text in ISO 8601's extended form: a `date` field takes `YYYY-MM-DD`; a `dateTime` field an RFC 3339
     * date-time with NO offset (its stored local time, e.g. `2026-04-01T10:00:00`); a `dateTimeStamp` field one
     * WITH an offset (`Z` or `+hh:mm`). Anything else is `invalid_type`.
     * @public
     */
    values?: __DocumentType[] | undefined;
    /**
     * Legacy form: the field reference, `dataset.field`.
     * @public
     */
    field?: string | undefined;
    /**
     * Legacy form: the comparison.
     * @public
     */
    op?: EvaluateFilterOp | undefined;
    /**
     * Legacy form: a single string or number.
     * @public
     */
    value?: __DocumentType | undefined;
}
/**
 * One group-by entry: a field, and a grain when the field is a time field.
 * @public
 */
export interface EvaluateGroupBy {
    /**
     * Field reference, `dataset.field`.
     * @public
     */
    field: string | undefined;
    /**
     * Default time aggregation granularity for a metric.
     * @public
     */
    grain?: TimeGrain | undefined;
}
/**
 * One segment of a call and the values bound to its parameters.
 * @public
 */
export interface EvaluateSegment {
    /**
     * Segment id, or its name when no other segment shares it.
     * @public
     */
    segment: string | undefined;
    /**
     * A preset of the segment that binds some parameters.
     * @public
     */
    preset?: string | undefined;
    /**
     * Parameter name to value; each value is a single string or number.
     * @public
     */
    params?: Record<string, __DocumentType> | undefined;
    /**
     * `include` (the default) or `exclude`: an excluded segment removes its members. Exclusion is
     * served only when `segmentLogic` is `AND` and at least one segment is included; otherwise
     * the call is refused `unsupported_feature` with 0 answer executions.
     * @public
     */
    polarity?: string | undefined;
    /**
     * The segment revision the caller read (e.g. from GetSegment); a different current
     * revision refuses `revision_mismatch` with 0 answer executions.
     * @public
     */
    expectedRevision?: number | undefined;
}
/**
 * One bracketed group: at least two segments, combined by a logic other than the call's own. An excluded
 * segment needs an `AND` group with a positive segment, as in the call.
 * @public
 */
export interface EvaluateSegmentGroup {
    /**
     * How this group's segments combine: `AND` or `OR`.
     * @public
     */
    logic: EvaluateSegmentLogic | undefined;
    /**
     * The group's segments; a segment here takes the same members as one of the call's.
     * @public
     */
    segments: EvaluateSegment[] | undefined;
}
/**
 * A time range: an explicit `[start, end)`, or a relative period.
 * @public
 */
export interface EvaluateTimeRange {
    /**
     * Inclusive start, an ISO 8601 date or date-time.
     * @public
     */
    start?: string | undefined;
    /**
     * Exclusive end, an ISO 8601 date or date-time.
     * @public
     */
    end?: string | undefined;
    /**
     * A relative period, e.g. `LAST_MONTH`.
     * @public
     */
    period?: string | undefined;
    /**
     * The period a relative comparison is taken against.
     * @public
     */
    basePeriod?: string | undefined;
    /**
     * The reference instant relative periods resolve from.
     * @public
     */
    reference?: string | undefined;
    /**
     * The calendar relative periods use.
     * @public
     */
    calendar?: string | undefined;
}
/**
 * The members of one structured call over a namespace's governed metrics: what EvaluateMetrics answers and
 * CompileMetrics compiles. Shared, so the two operations always take the same call.
 * @public
 */
export interface CompileMetricsInput {
    /**
     * Governed entity whose members the call reads, by entity name.
     * @public
     */
    entity: string | undefined;
    /**
     * Segments that select the members, each with its bound parameters: one flat group of at
     * most the server's segment limit (8 by default, configurable). Beyond it the call is
     * refused `unsupported_composition` (a profile limit) with 0 answer executions.
     * @public
     */
    segments?: EvaluateSegment[] | undefined;
    /**
     * Metrics to evaluate, by metric name. Omit with `read: count` to count members.
     * @public
     */
    metrics?: string[] | undefined;
    /**
     * A read other than metric evaluation: `count` (a member count) or `members` (the members).
     * @public
     */
    read?: EvaluateRead | undefined;
    /**
     * Fields to group by, each optionally at a time grain.
     * @public
     */
    groupBy?: EvaluateGroupBy[] | undefined;
    /**
     * Query-time filters on fields the metric declares filterable.
     * @public
     */
    filters?: EvaluateFilter[] | undefined;
    /**
     * Time range over the metric's time dimension.
     * @public
     */
    timeRange?: EvaluateTimeRange | undefined;
    /**
     * Reserved. Declared so a caller can see it; refused until it is served.
     * @public
     */
    orderBy?: string[] | undefined;
    /**
     * Reserved. Declared so a caller can see it; refused until it is served.
     * @public
     */
    limit?: number | undefined;
    /**
     * The most members a `members` read returns; more is refused, never truncated silently.
     * @public
     */
    maxMembers?: number | undefined;
    /**
     * Metric name to the revision the caller read; a different current revision
     * refuses `revision_mismatch` with 0 answer executions.
     * @public
     */
    expectedMetricRevisions?: Record<string, number> | undefined;
    /**
     * How the segments combine: `AND` (every segment, the default) or `OR` (any segment).
     * Each segment only selects members; filters are always AND-ed outside the group.
     * @public
     */
    segmentLogic?: EvaluateSegmentLogic | undefined;
    /**
     * Bracketed groups of segments: each group combines its own segments with its own logic,
     * and `segmentLogic` combines the call's segments and its groups. One level only. A group needs
     * at least two segments and a logic other than the call's, beside at least one other segment or
     * group; the segment limit counts every segment. Refused `unsupported_feature` with 0 answer
     * executions until the answering route serves groups.
     * @public
     */
    segmentGroups?: EvaluateSegmentGroup[] | undefined;
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
}
/**
 * One advisory note: its code, the metric it is about, and a plain-English message.
 * @public
 */
export interface EvaluateWarning {
    /**
     * The note's code, for example `shadowed_metric`.
     * @public
     */
    code: string | undefined;
    /**
     * The name of the metric the note is about, as the call named it.
     * @public
     */
    metric: string | undefined;
    /**
     * A plain-English sentence saying what the note means for the caller.
     * @public
     */
    message: string | undefined;
}
/**
 * The statement an EvaluateMetrics call would run, or the typed refusal it gets before execution.
 * @public
 */
export interface CompileMetricsOutput {
    /**
     * `ok` with the statement, or `refused` with a code.
     * @public
     */
    status: EvaluateStatus | undefined;
    /**
     * The refusal code when `status` is `refused`, the one EvaluateMetrics returns for the same call.
     * @public
     */
    code?: string | undefined;
    /**
     * For some refusals, e.g. `graph_source_unusable`: a plain-English reason that names the source and the fix.
     * @public
     */
    message?: string | undefined;
    /**
     * For a profile-limit refusal (`unsupported_read`, `unsupported_composition`): the version of the profile that
     * imposed the limit.
     * @public
     */
    profileVersion?: string | undefined;
    /**
     * The statement's language, when `status` is `ok`.
     * @public
     */
    language?: CompiledQueryLanguage | undefined;
    /**
     * The SQL dialect the statement is rendered in, on a SQL source (e.g. `POSTGRESQL`, `TRINO`).
     * @public
     */
    dialect?: string | undefined;
    /**
     * The data source the statement would run on, on a SQL source.
     * @public
     */
    dataSourceId?: string | undefined;
    /**
     * The compiled statement, when `status` is `ok`: the statement EvaluateMetrics hands to its query engine.
     * @public
     */
    query?: string | undefined;
    /**
     * Advisory notes, as on EvaluateMetrics (`shadowed_metric`).
     * @public
     */
    warnings?: EvaluateWarning[] | undefined;
}
/**
 * AI context for metric discoverability.
 * @public
 */
export interface MetricAiContext {
    /**
     * Alternative names the metric may be referred to by.
     * @public
     */
    synonyms?: string[] | undefined;
    /**
     * Free-text guidance for how to use or interpret the metric.
     * @public
     */
    instructions?: string | undefined;
    /**
     * Example questions or usages illustrating the metric.
     * @public
     */
    examples?: string[] | undefined;
}
/**
 * A single dialect + expression pair.
 * @public
 */
export interface MetricDialect {
    /**
     * SQL dialect identifier.
     * @public
     */
    dialect: SqlDialect | undefined;
    /**
     * SQL expression. Must be a full SELECT statement (or set operation) —
     * e.g. "SELECT COUNT(*) AS total FROM orders". Bare aggregate fragments
     * like "COUNT(*)" are rejected: the serve-time SQL firewall only executes
     * top-level SELECT statements, and onboarding validates the same shape.
     * @public
     */
    expression: string | undefined;
}
/**
 * Expression container with multi-dialect support.
 * @public
 */
export interface MetricExpression {
    /**
     * Per-dialect SQL expressions for the metric.
     * @public
     */
    dialects: MetricDialect[] | undefined;
}
/**
 * One equality in a join condition: left column = right column.
 * @public
 */
export interface JoinOn {
    /**
     * Left-hand column of the equality.
     * @public
     */
    left: string | undefined;
    /**
     * Right-hand column of the equality.
     * @public
     */
    right: string | undefined;
}
/**
 * A join to another table, aliased, on one or more column equalities.
 * @public
 */
export interface MetricJoin {
    /**
     * Table to join to.
     * @public
     */
    table: string | undefined;
    /**
     * Alias the joined table is referenced by.
     * @public
     */
    alias: string | undefined;
    /**
     * Column equalities forming the ON condition.
     * @public
     */
    on: JoinOn[] | undefined;
    /**
     * Cardinality; defaults to ONE_TO_MANY (an undeclared join is treated as fanning).
     * @public
     */
    relationship?: JoinRelationship | undefined;
}
/**
 * A typed predicate: column OP a bound parameter or a literal. Exactly one of
 * `param` / `value` is set. No raw SQL — this is what keeps a metric
 * dialect-agnostic and injection-safe.
 * @public
 */
export interface MetricFilter {
    /**
     * Column being compared.
     * @public
     */
    column: string | undefined;
    /**
     * A filter comparison operator (dialect-agnostic; rendered per backend).
     * @public
     */
    op: FilterOp | undefined;
    /**
     * Name of the parameter supplying the right-hand value.
     * @public
     */
    param?: string | undefined;
    /**
     * A fixed right-hand literal (used instead of `param`), as a string the service
     * coerces to the column's type.
     * @public
     */
    value?: string | undefined;
}
/**
 * A typed, bounded parameter a caller fills at request time.
 * @public
 */
export interface MetricParameter {
    /**
     * Parameter name, referenced by filters and supplied by callers.
     * @public
     */
    name: string | undefined;
    /**
     * Type of a metric parameter.
     * @public
     */
    type: ParamType | undefined;
    /**
     * Value used when the caller supplies none, as a string the service coerces to
     * `type` (e.g. "0.5" for a NUMBER parameter).
     * @public
     */
    defaultValue?: string | undefined;
    /**
     * Lower bound for a NUMBER parameter.
     * @public
     */
    minimum?: number | undefined;
    /**
     * Upper bound for a NUMBER parameter.
     * @public
     */
    maximum?: number | undefined;
    /**
     * Permitted values for an ENUM parameter.
     * @public
     */
    allowedValues?: string[] | undefined;
    /**
     * For an ENTITY parameter: the A-Box class whose values fill it ("genre",
     * "artist"). Lets the matcher bind a bare value to this metric by its class.
     * @public
     */
    entityClass?: string | undefined;
    /**
     * For a cutoff parameter (an intensity threshold such as an affinity score): when the
     * metric is denied without a qualifier ("doesn't use Netflix"), deny it at every level,
     * so the excluded condition omits this parameter's filter. Leave unset when the default
     * is part of what the metric means ("big spenders" = total above 100): then "not big
     * spenders" keeps the cutoff.
     * @public
     */
    omitWhenNegated?: boolean | undefined;
}
/**
 * A typed aggregation over the member body.
 * @public
 */
export interface MetricMeasure {
    /**
     * Measure name, referenced by a request.
     * @public
     */
    name: string | undefined;
    /**
     * A measure's aggregation.
     * @public
     */
    agg: MeasureAgg | undefined;
    /**
     * Extra tables the measure needs beyond the member body.
     * @public
     */
    joins?: MetricJoin[] | undefined;
    /**
     * Column to aggregate; required for SUM/AVG/MIN/MAX, ignored for COUNT.
     * @public
     */
    column?: string | undefined;
    /**
     * Parameters the measure declares.
     * @public
     */
    parameters?: MetricParameter[] | undefined;
    /**
     * Predicates that scope the aggregate — rendered as `agg(CASE WHEN ... THEN col END)`
     * so the measure only counts matching rows (e.g. SUM(amount) of returned orders).
     * @public
     */
    filters?: MetricFilter[] | undefined;
}
/**
 * A parameterized member body plus its inputs. Present only on fragment metrics.
 * A stored metric is either raw SQL (`expression`) or a fragment. A request may carry both: the fragment wins
 * (see CreateMetric).
 * @public
 */
export interface FragmentSpec {
    /**
     * The member identifier, e.g. "m.id"; the alias is the part before the dot.
     * @public
     */
    memberKey: string | undefined;
    /**
     * Joins the member body needs.
     * @public
     */
    joins?: MetricJoin[] | undefined;
    /**
     * Predicates that make up the member body.
     * @public
     */
    filters?: MetricFilter[] | undefined;
    /**
     * Typed parameters a metric declares.
     * @public
     */
    parameters?: MetricParameter[] | undefined;
    /**
     * Preset phrase -> parameter bindings, e.g. "fanatics" -> \{threshold: 0.8\}.
     * @public
     */
    presets?: Record<string, Record<string, string>> | undefined;
    /**
     * Member-level dimensions (name -> column) available to group by.
     * @public
     */
    dimensions?: Record<string, string> | undefined;
    /**
     * Dimensions whose column lives on a joined fact table (name -> the join to reach it).
     * @public
     */
    dimensionJoins?: Record<string, MetricJoin> | undefined;
    /**
     * What this customer calls its members ("subscribers", "viewers") — subject nouns the
     * matcher recognises in addition to the generic ones.
     * @public
     */
    subject?: string[] | undefined;
    /**
     * Dimension names that accept numeric ranges ("age"), so "under 25" binds to them.
     * @public
     */
    numeric?: string[] | undefined;
    /**
     * Measures a metric exposes.
     * @public
     */
    measures?: MetricMeasure[] | undefined;
}
/**
 * @public
 */
export interface CreateMetricInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Metric name: alphanumeric + underscores, 1-128 chars.
     * @public
     */
    name: string | undefined;
    /**
     * Display-only label for the metric. Omit (or send null) for no label.
     * @public
     */
    label?: string | undefined;
    /**
     * Human-readable description of what the metric measures.
     * @public
     */
    description: string | undefined;
    /**
     * A raw SQL metric's body: its full statements, one per dialect. Send this or `fragment`; a fragment
     * metric is written with `fragment` alone and has no SQL form. When `fragment` is also sent, the fragment
     * defines the metric and this expression is ignored, with an `expression_ignored` warning. A body with
     * neither is refused (`schema_validation`, field `metric.body-shape`).
     * @public
     */
    expression?: MetricExpression | undefined;
    /**
     * Data source identifier reference.
     * @public
     */
    dataSourceId: string | undefined;
    /**
     * Source table name reference.
     * @public
     */
    sourceTable: string | undefined;
    /**
     * Default time aggregation granularity for a metric.
     * @public
     */
    defaultTimeGrain?: TimeGrain | undefined;
    /**
     * Unit of measure for the metric value (e.g. "USD", "count").
     * @public
     */
    unit?: string | undefined;
    /**
     * Data type of the value the metric returns (e.g. "integer", "decimal").
     * @public
     */
    returnType?: string | undefined;
    /**
     * AI context for metric discoverability.
     * @public
     */
    aiContext?: MetricAiContext | undefined;
    /**
     * Ontology concept URIs this metric is associated with.
     * @public
     */
    ontologyConcepts?: string[] | undefined;
    /**
     * Parameterized member body. When it is present it defines the metric, and any `expression` beside it is
     * ignored (warning `expression_ignored`).
     * @public
     */
    fragment?: FragmentSpec | undefined;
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
 * Full metric definition.
 * @public
 */
export interface MetricDefinition {
    /**
     * Server-assigned unique identifier.
     * @public
     */
    metricId?: string | undefined;
    /**
     * Namespace this metric belongs to.
     * @public
     */
    namespaceId?: string | undefined;
    /**
     * Metric name: alphanumeric + underscores, 1-128 chars.
     * @public
     */
    name: string | undefined;
    /**
     * Display-only label for the metric. Absent when the metric has none.
     * @public
     */
    label?: string | undefined;
    /**
     * Human-readable description of what the metric measures.
     * @public
     */
    description: string | undefined;
    /**
     * Expression container with multi-dialect support.
     * @public
     */
    expression: MetricExpression | undefined;
    /**
     * Data source identifier reference.
     * @public
     */
    dataSourceId: string | undefined;
    /**
     * Source table name reference.
     * @public
     */
    sourceTable: string | undefined;
    /**
     * Default time aggregation granularity for a metric.
     * @public
     */
    defaultTimeGrain?: TimeGrain | undefined;
    /**
     * Unit of measure for the metric value (e.g. "USD", "count").
     * @public
     */
    unit?: string | undefined;
    /**
     * Data type of the value the metric returns (e.g. "integer", "decimal").
     * @public
     */
    returnType?: string | undefined;
    /**
     * AI context for metric discoverability.
     * @public
     */
    aiContext?: MetricAiContext | undefined;
    /**
     * Ontology concept URIs this metric is associated with.
     * @public
     */
    ontologyConcepts?: string[] | undefined;
    /**
     * Set by server — principal who created/updated the metric.
     * @public
     */
    definedBy?: string | undefined;
    /**
     * Set by server — date the metric became effective.
     * @public
     */
    effectiveFrom?: string | undefined;
}
/**
 * A segment and the values its parameters are bound to.
 * @public
 */
export interface AggregateFilter {
    /**
     * The segment's id.
     * @public
     */
    segment: string | undefined;
    /**
     * Each segment parameter's bound value, as text.
     * @public
     */
    values?: Record<string, string> | undefined;
}
/**
 * One aggregate function over one field (`dataset.field`).
 * @public
 */
export interface MetricAggregateMeasure {
    /**
     * COUNT, COUNT_DISTINCT, SUM, AVG, MIN or MAX.
     * @public
     */
    agg: string | undefined;
    /**
     * The field (`dataset.field`); withheld from a caller without the schema right.
     * @public
     */
    field?: string | undefined;
}
/**
 * An aggregate metric's body: `measure` over its base `dataset`, with segment filters.
 * @public
 */
export interface MetricAggregateBody {
    /**
     * The base dataset; withheld from a caller without `viewSource`, as `field` and `allowedDimensions` are.
     * @public
     */
    dataset?: string | undefined;
    /**
     * One aggregate function over one field (`dataset.field`).
     * @public
     */
    measure: MetricAggregateMeasure | undefined;
    /**
     * Definition-time segment filters, each a segment and its bound values.
     * @public
     */
    filters?: AggregateFilter[] | undefined;
    /**
     * Fields (`dataset.field`) a call may group by.
     * @public
     */
    allowedDimensions?: string[] | undefined;
}
/**
 * A fragment metric's body. `spec` and `sourceTable` are withheld without `viewSource`.
 * @public
 */
export interface MetricFragmentBody {
    /**
     * A parameterized member body plus its inputs. Present only on fragment metrics.
     * A stored metric is either raw SQL (`expression`) or a fragment. A request may carry both: the fragment wins
     * (see CreateMetric).
     * @public
     */
    spec?: FragmentSpec | undefined;
    /**
     * Data source identifier reference.
     * @public
     */
    dataSourceId: string | undefined;
    /**
     * Source table name reference.
     * @public
     */
    sourceTable?: string | undefined;
}
/**
 * A raw SPARQL metric's body. `query` is withheld without `viewOntology`.
 * @public
 */
export interface MetricSparqlBody {
    /**
     * The SPARQL SELECT query, run as written.
     * @public
     */
    query?: string | undefined;
    /**
     * Data source identifier reference.
     * @public
     */
    dataSourceId: string | undefined;
}
/**
 * A raw SQL metric's body. `expression` and `sourceTable` are withheld without `viewSource`.
 * @public
 */
export interface MetricSqlBody {
    /**
     * Expression container with multi-dialect support.
     * @public
     */
    expression?: MetricExpression | undefined;
    /**
     * Data source identifier reference.
     * @public
     */
    dataSourceId: string | undefined;
    /**
     * Source table name reference.
     * @public
     */
    sourceTable?: string | undefined;
}
/**
 * A metric of any kind, as the `models` member of a read answers it. Exactly one body member (`sql`, `sparql`, `fragment` or
 * `aggregate`) is set. Schema the caller may not see is withheld inside it, and the body member stays: SQL text,
 * tables, fragment specs, datasets and fields need `viewSource`; SPARQL text and ontology concepts need
 * `viewOntology`.
 * @public
 */
export interface Metric {
    /**
     * The stable id: never reused, the same before and after a metric-store metric is adopted.
     * @public
     */
    metricId: string | undefined;
    /**
     * Metric name: alphanumeric + underscores, 1-128 chars.
     * @public
     */
    name: string | undefined;
    /**
     * Display-only label for the metric. Absent when the metric has none.
     * @public
     */
    label?: string | undefined;
    /**
     * Human-readable description of what the metric measures.
     * @public
     */
    description?: string | undefined;
    /**
     * A metric's kind: `raw` runs its SQL or SPARQL text as written; `fragment` is a parameterized member set over one
     * table; `aggregate` is one `\{agg, field\}` over a dataset.
     * @public
     */
    kind: MetricKind | undefined;
    /**
     * Unit of measure for the metric value (e.g. "USD", "count").
     * @public
     */
    unit?: string | undefined;
    /**
     * Data type of the value the metric returns (e.g. "integer", "decimal").
     * @public
     */
    returnType?: string | undefined;
    /**
     * Default time aggregation granularity for a metric.
     * @public
     */
    defaultTimeGrain?: TimeGrain | undefined;
    /**
     * AI context for metric discoverability.
     * @public
     */
    aiContext?: MetricAiContext | undefined;
    /**
     * Ontology concept URIs this metric is associated with.
     * @public
     */
    ontologyConcepts?: string[] | undefined;
    /**
     * Set by server — principal who created the metric.
     * @public
     */
    definedBy?: string | undefined;
    /**
     * Set by server — date the metric became effective.
     * @public
     */
    effectiveFrom?: string | undefined;
    /**
     * The metric's current revision.
     * @public
     */
    revision: number | undefined;
    /**
     * A raw SQL body: dialect statements on one table of one source.
     * @public
     */
    sql?: MetricSqlBody | undefined;
    /**
     * A raw SPARQL body: one query on one graph source.
     * @public
     */
    sparql?: MetricSparqlBody | undefined;
    /**
     * A fragment body: the same FragmentSpec CreateMetric takes, on one table of one source.
     * @public
     */
    fragment?: MetricFragmentBody | undefined;
    /**
     * One aggregate over a field of a governed dataset.
     * @public
     */
    aggregate?: MetricAggregateBody | undefined;
}
/**
 * Validation warning returned alongside successful create/update.
 * @public
 */
export interface ValidationWarning {
    /**
     * Name of the field the warning applies to.
     * @public
     */
    field: string | undefined;
    /**
     * Human-readable description of the warning.
     * @public
     */
    message: string | undefined;
    /**
     * Severity level attached to a validation warning.
     * @public
     */
    severity: WarningSeverity | undefined;
}
/**
 * Result of creating a metric, including the persisted definition and any warnings.
 * @public
 */
export interface CreateMetricOutput {
    /**
     * The written metric in the `MetricDefinition` shape, when the body was raw SQL (`expression`): byte for byte what v0.3.11
     * answers. Absent for any other kind.
     * @public
     */
    metric?: MetricDefinition | undefined;
    /**
     * The written metric as `GET ...?view=models` reads it, when the body was any other kind (`fragment`).
     * Absent for a raw SQL metric: exactly one of `metric` and `model` is present.
     * @public
     */
    model?: Metric | undefined;
    /**
     * Non-fatal validation warnings raised during creation.
     * @public
     */
    warnings?: ValidationWarning[] | undefined;
}
/**
 * @public
 */
export interface DeleteMetricInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Metric name: alphanumeric + underscores, 1-128 chars.
     * @public
     */
    name: string | undefined;
    /**
     * `metrics`: the `MetricDefinition` shape, raw SQL metrics only (v0.3.11). `models`: `Metric` only, every kind. Absent: both
     * members, every kind.
     * @public
     */
    view?: MetricView | undefined;
}
/**
 * @public
 */
export interface DeleteSegmentInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * The segment's id, as ListSegments returns it.
     * @public
     */
    segmentId: string | undefined;
}
/**
 * The members of one structured call over a namespace's governed metrics: what EvaluateMetrics answers and
 * CompileMetrics compiles. Shared, so the two operations always take the same call.
 * @public
 */
export interface EvaluateMetricsInput {
    /**
     * Governed entity whose members the call reads, by entity name.
     * @public
     */
    entity: string | undefined;
    /**
     * Segments that select the members, each with its bound parameters: one flat group of at
     * most the server's segment limit (8 by default, configurable). Beyond it the call is
     * refused `unsupported_composition` (a profile limit) with 0 answer executions.
     * @public
     */
    segments?: EvaluateSegment[] | undefined;
    /**
     * Metrics to evaluate, by metric name. Omit with `read: count` to count members.
     * @public
     */
    metrics?: string[] | undefined;
    /**
     * A read other than metric evaluation: `count` (a member count) or `members` (the members).
     * @public
     */
    read?: EvaluateRead | undefined;
    /**
     * Fields to group by, each optionally at a time grain.
     * @public
     */
    groupBy?: EvaluateGroupBy[] | undefined;
    /**
     * Query-time filters on fields the metric declares filterable.
     * @public
     */
    filters?: EvaluateFilter[] | undefined;
    /**
     * Time range over the metric's time dimension.
     * @public
     */
    timeRange?: EvaluateTimeRange | undefined;
    /**
     * Reserved. Declared so a caller can see it; refused until it is served.
     * @public
     */
    orderBy?: string[] | undefined;
    /**
     * Reserved. Declared so a caller can see it; refused until it is served.
     * @public
     */
    limit?: number | undefined;
    /**
     * The most members a `members` read returns; more is refused, never truncated silently.
     * @public
     */
    maxMembers?: number | undefined;
    /**
     * Metric name to the revision the caller read; a different current revision
     * refuses `revision_mismatch` with 0 answer executions.
     * @public
     */
    expectedMetricRevisions?: Record<string, number> | undefined;
    /**
     * How the segments combine: `AND` (every segment, the default) or `OR` (any segment).
     * Each segment only selects members; filters are always AND-ed outside the group.
     * @public
     */
    segmentLogic?: EvaluateSegmentLogic | undefined;
    /**
     * Bracketed groups of segments: each group combines its own segments with its own logic,
     * and `segmentLogic` combines the call's segments and its groups. One level only. A group needs
     * at least two segments and a logic other than the call's, beside at least one other segment or
     * group; the segment limit counts every segment. Refused `unsupported_feature` with 0 answer
     * executions until the answering route serves groups.
     * @public
     */
    segmentGroups?: EvaluateSegmentGroup[] | undefined;
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * The caller's time budget in milliseconds. The REST integration timeout defaults to
     * 29,000 ms and can be configured up to 120,000 ms. A caller can narrow that budget.
     * One deadline covers grant resolution, compilation, transport and decoding. A missing
     * caller identity is refused with HTTP 403. If the deadline expires before the service
     * can resolve an identified caller's grant, it returns HTTP 503. After grant resolution,
     * a budget spent before submission is refused `deadline_exhausted` with 0 answer executions.
     * @public
     */
    timeoutMs?: number | undefined;
}
/**
 * One column of a measure read's rows.
 * @public
 */
export interface EvaluateColumn {
    /**
     * The metric's name, or the grouped dimension's `dataset.field`.
     * @public
     */
    name: string | undefined;
    /**
     * `dimension` or `measure`.
     * @public
     */
    role: string | undefined;
    /**
     * The cells' datatype: the dimension field's governed datatype, or for the measure `decimal`, `integer`,
     * another governed datatype for MIN and MAX, or `average` (an `\{avg, sum, count\}` cell).
     * @public
     */
    datatype: string | undefined;
}
/**
 * One group of an answer.
 * @public
 */
export interface EvaluateGroup {
    /**
     * The group key: a value, or one value per group-by entry.
     * @public
     */
    key: __DocumentType | undefined;
    /**
     * The group's value: a decimal string, an integer count, or an average.
     * @public
     */
    value: __DocumentType | undefined;
}
/**
 * The half-open range an answer covers.
 * @public
 */
export interface EvaluateResolvedRange {
    /**
     * Inclusive start.
     * @public
     */
    start: string | undefined;
    /**
     * Exclusive end.
     * @public
     */
    end: string | undefined;
}
/**
 * The answer to an EvaluateMetrics call, or its typed refusal.
 * @public
 */
export interface EvaluateMetricsOutput {
    /**
     * `ok` with a value or groups, or `refused` with a code.
     * @public
     */
    status: EvaluateStatus | undefined;
    /**
     * The refusal code when `status` is `refused`, e.g. `undeclared_field`.
     * @public
     */
    code?: string | undefined;
    /**
     * For some refusals, e.g. `graph_source_unusable`: a plain-English reason that names the source and the fix.
     * Optional; a client that does not read it still has `code`.
     * @public
     */
    message?: string | undefined;
    /**
     * The ungrouped value: a decimal string, an integer count (a string
     * beyond 2^53 - 1), or an average `\{avg, sum, count\}`.
     * @public
     */
    value?: __DocumentType | undefined;
    /**
     * The grouped values, one per group key.
     * @public
     */
    groups?: EvaluateGroup[] | undefined;
    /**
     * True when a member falls in more than one group.
     * @public
     */
    overlap?: boolean | undefined;
    /**
     * The time grain the answer is bucketed at, when grouped by time.
     * @public
     */
    grain?: string | undefined;
    /**
     * The half-open time range the answer covers, after relative periods resolve.
     * @public
     */
    resolvedRange?: EvaluateResolvedRange | undefined;
    /**
     * How many queries were executed to answer (0 when refused before execution).
     * @public
     */
    answerExecutions: number | undefined;
    /**
     * The compiled statement that answered, for inspection, when the backend reports it.
     * @public
     */
    query?: string | undefined;
    /**
     * For a profile-limit refusal (`unsupported_read`, `unsupported_composition`): the
     * version of the profile that imposed the limit. A later profile may serve the call.
     * @public
     */
    profileVersion?: string | undefined;
    /**
     * For a `timeout` refusal: `observed` when the engine confirmed the remote statement
     * was cancelled, otherwise `unproven`.
     * @public
     */
    remoteCancellation?: string | undefined;
    /**
     * The selected members, for a `members` read.
     * @public
     */
    members?: __DocumentType[] | undefined;
    /**
     * For a measure read: the columns of `rows`, the dimension first when grouped, then the measure.
     * Absent on a `members` or `count` read, whose shape is unchanged.
     * @public
     */
    columns?: EvaluateColumn[] | undefined;
    /**
     * For a measure read: one row per answer (per group when grouped), its cells in `columns`' order and types,
     * decimals as exact decimal strings and counts as integers (strings beyond 2^53 - 1), as in `value`.
     * @public
     */
    rows?: __DocumentType[][] | undefined;
    /**
     * Advisory notes on an answered call; the answer is unchanged. `shadowed_metric`: the metric store also holds a
     * metric of a named metric's name (a pair an earlier build could store), and GetMetric shows that copy.
     * @public
     */
    warnings?: EvaluateWarning[] | undefined;
}
/**
 * @public
 */
export interface ExportMetricsInput {
    /**
     * The namespace whose definitions are imported or exported.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * The selected encoding; it never triggers format sniffing or fallback.
     * @public
     */
    documentFormat: MetricDocumentFormat | undefined;
    /**
     * Delivery: inline by default, or s3 with a download URL.
     * @public
     */
    format?: ExportFormat | undefined;
    /**
     * Native/record serialization: json by default, or yaml; query name as.
     * @public
     */
    serialization?: ExportSerialization | undefined;
    /**
     * Ossie export only: include fragment metric records; defaults false.
     * @public
     */
    fragmentMetrics?: boolean | undefined;
    /**
     * With key, select one native governed object.
     * @public
     */
    kind?: GovernedObjectKind | undefined;
    /**
     * With kind, select one native governed object; hidden keys appear missing.
     * @public
     */
    key?: string | undefined;
    /**
     * Metric-record export only: select one readable metric.
     * @public
     */
    name?: string | undefined;
    /**
     * OSI export only: repeated readable metric names; omitted means all.
     * @public
     */
    names?: string[] | undefined;
    /**
     * Governed-documents export only: the required approved source to bind exported raw documents to.
     * @public
     */
    dataSourceId?: string | undefined;
}
/**
 * One item of an interchange report.
 * @public
 */
export interface InterchangeReportItem {
    /**
     * The object, for example `dataset:housemates` or `segment:appAffinity`.
     * @public
     */
    object: string | undefined;
    /**
     * The part of the object, empty for the whole object.
     * @public
     */
    path: string | undefined;
    /**
     * The reason code, for example `graph_source` or `foreign_defaults`.
     * @public
     */
    reason: string | undefined;
    /**
     * What happened, in words.
     * @public
     */
    message: string | undefined;
}
/**
 * The selected encoding, its inline file or S3 download, and omission and visibility reports.
 * @public
 */
export interface ExportMetricsOutput {
    /**
     * The selected encoding; it never triggers format sniffing or fallback.
     * @public
     */
    documentFormat: MetricDocumentFormat | undefined;
    /**
     * Inline delivery only: the serialized file, exclusive with downloadUrl.
     * @public
     */
    content?: string | undefined;
    /**
     * S3 delivery only: the presigned download URL.
     * @public
     */
    downloadUrl?: string | undefined;
    /**
     * S3 delivery only: seconds until the URL expires.
     * @public
     */
    expiresIn?: number | undefined;
    /**
     * Items represented differently by this format.
     * @public
     */
    conversions?: InterchangeReportItem[] | undefined;
    /**
     * Items omitted or refused, retaining existing reasons and paths.
     * @public
     */
    losses?: InterchangeReportItem[] | undefined;
    /**
     * Count of hidden objects; omitted when unknown, never guessed.
     * @public
     */
    withheld?: number | undefined;
}
/**
 * @public
 */
export interface ExportOsiInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Response format: "inline" (default) returns content in body,
     * "s3" writes to S3 and returns a pre-signed download URL.
     * @public
     */
    format?: ExportFormat | undefined;
    /**
     * Optional subset of metric names to export (repeated query param,
     * e.g. ?names=a&names=b). Omit to export every metric in the
     * namespace (default, unchanged behavior).
     * @public
     */
    names?: string[] | undefined;
}
/**
 * Result of an OSI export, either inline YAML content or a pre-signed download URL.
 * @public
 */
export interface ExportOsiOutput {
    /**
     * OSI YAML content (populated when format=inline or omitted).
     * @public
     */
    content?: string | undefined;
    /**
     * Pre-signed S3 GET URL for downloading the export (populated when format=s3).
     * @public
     */
    downloadUrl?: string | undefined;
    /**
     * Seconds until the download URL expires (populated when format=s3).
     * @public
     */
    expiresIn?: number | undefined;
    /**
     * Each object of the namespace the file does not hold, with its reason and the export that carries it (for
     * example `graph_source`: exported in COA-native). Objects the caller's grant hides are not named.
     * @public
     */
    losses?: InterchangeReportItem[] | undefined;
    /**
     * Number of objects of the namespace, of any kind, the caller's grant hides. They are named nowhere. Null
     * when the namespace's objects can't be read; losses then holds a `governed store` entry, reason `unavailable`.
     * @public
     */
    withheld?: number | undefined;
}
/**
 * @public
 */
export interface GetEvaluateCatalogInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
}
/**
 * An entity a call names in `entity`.
 * @public
 */
export interface EvaluateCatalogEntity {
    /**
     * The entity's id.
     * @public
     */
    entityId: string | undefined;
    /**
     * The entity's name: the call's `entity`.
     * @public
     */
    name: string | undefined;
    /**
     * Dimensions (`dataset.field`) a member count of this entity may group by.
     * @public
     */
    dimensions: string[] | undefined;
    /**
     * How a member is identified, as stored: a SQL key on a dataset, or an IRI class.
     * @public
     */
    identity?: __DocumentType | undefined;
    /**
     * The entity's matching hints, as stored (its subject nouns), when it declares them.
     * @public
     */
    matching?: __DocumentType | undefined;
}
/**
 * One graph metric's filter field for one entity.
 * @public
 */
export interface EvaluateCatalogFilterField {
    /**
     * The metric's id, as in `metrics`.
     * @public
     */
    metricId: string | undefined;
    /**
     * The entity whose members the metric aggregates over, as in `entities`.
     * @public
     */
    entityId: string | undefined;
    /**
     * The filter field, `dataset.field`: a call filters it with `\{dimension: field, operator: "equals"\}`.
     * @public
     */
    field: string | undefined;
    /**
     * The class of the field's values (an IRI), from the field's `entityClass`.
     * @public
     */
    entityClass: string | undefined;
}
/**
 * The governed objects an EvaluateMetrics call can name.
 * @public
 */
export interface GetEvaluateCatalogOutput {
    /**
     * The namespace's entities.
     * @public
     */
    entities: EvaluateCatalogEntity[] | undefined;
    /**
     * The namespace's segments as stored, each with its `segmentId`. The optional `entity` names
     * its unique readable member entity resolved from the scope; the stored scope stays unchanged.
     * @public
     */
    segments: __DocumentType[] | undefined;
    /**
     * The namespace's metrics as stored, each with its `metricId` and `entities`: the readable
     * canonical member entity names compatible with its dataset binding. None or several are not a unique binding.
     * @public
     */
    metrics: __DocumentType[] | undefined;
    /**
     * The namespace's datasets as stored: the fields segments compare and metrics measure.
     * @public
     */
    datasets?: __DocumentType[] | undefined;
    /**
     * The namespace's relationships as stored: how a fact dataset reaches an entity's member dataset.
     * @public
     */
    relationships?: __DocumentType[] | undefined;
    /**
     * For each graph metric, the entity it aggregates over and each field in its `allowedFilters` that declares
     * the class of its values (`entityClass`): what graph Tier 1 binds a value such as an app to. Absent when no
     * graph metric has such a field.
     * @public
     */
    metricFilterFields?: EvaluateCatalogFilterField[] | undefined;
    /**
     * Advisory notes about the metrics as served. `shadowed_metric` means the metric store also holds a copy
     * of the same name; this catalog still serves the governed copy. Absent when no notes apply.
     * @public
     */
    warnings?: EvaluateWarning[] | undefined;
}
/**
 * @public
 */
export interface GetImportJobInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Identifier of the async import job to poll.
     * @public
     */
    jobId: string | undefined;
}
/**
 * Current status and progress counters for an asynchronous OSI import job.
 * @public
 */
export interface ImportJobOutput {
    /**
     * Identifier of the import job.
     * @public
     */
    jobId: string | undefined;
    /**
     * Status of an asynchronous import job.
     * @public
     */
    status: ImportJobStatus | undefined;
    /**
     * Total number of metrics in the import.
     * @public
     */
    metricsTotal: number | undefined;
    /**
     * Number of metrics processed so far.
     * @public
     */
    metricsProcessed: number | undefined;
    /**
     * Number of new metrics created so far.
     * @public
     */
    metricsCreated: number | undefined;
    /**
     * Number of existing metrics updated so far.
     * @public
     */
    metricsUpdated: number | undefined;
    /**
     * Fatal errors encountered during the import.
     * @public
     */
    errors?: string[] | undefined;
    /**
     * Non-fatal warnings raised during the import.
     * @public
     */
    warnings?: string[] | undefined;
}
/**
 * @public
 */
export interface GetMetricInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Metric name: alphanumeric + underscores, 1-128 chars.
     * @public
     */
    name: string | undefined;
    /**
     * `metrics`: the `MetricDefinition` shape, raw SQL metrics only (v0.3.11). `models`: `Metric` only, every kind. Absent: both
     * members, every kind.
     * @public
     */
    view?: MetricView | undefined;
}
/**
 * Result of retrieving a single metric definition. Without `view`, `model` for every kind and also `metric` for a raw
 * SQL metric. With `view=metrics`, `metric` only, as v0.3.11: a metric of another kind is `NotFoundError`. With
 * `view=models`, `model` only.
 * @public
 */
export interface GetMetricOutput {
    /**
     * A raw SQL metric in the `MetricDefinition` shape, byte for byte as v0.3.11 answers it. Absent for any other kind and with
     * `view=models`.
     * @public
     */
    metric?: MetricDefinition | undefined;
    /**
     * The metric of any kind, raw SQL included, as `Metric`. Absent with `view=metrics`.
     * @public
     */
    model?: Metric | undefined;
}
/**
 * @public
 */
export interface GetOsiUploadUrlInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Original filename (used for content-type validation).
     * @public
     */
    filename: string | undefined;
}
/**
 * @public
 */
export interface GetOsiUploadUrlOutput {
    /**
     * Pre-signed S3 PUT URL. Upload the YAML file here with Content-Type: application/x-yaml.
     * @public
     */
    uploadUrl: string | undefined;
    /**
     * S3 key to pass to ImportOsi after upload completes.
     * @public
     */
    s3Key: string | undefined;
    /**
     * Seconds until the pre-signed URL expires.
     * @public
     */
    expiresIn: number | undefined;
}
/**
 * @public
 */
export interface GetSegmentInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * The segment's id, as ListSegments returns it.
     * @public
     */
    segmentId: string | undefined;
}
/**
 * The words a question uses for a segment; the Tier 1 matcher reads them for SQL and graph segments alike.
 * @public
 */
export interface SegmentMatching {
    /**
     * Phrases that introduce the segment's value ("bought", "fans of").
     * @public
     */
    triggers?: string[] | undefined;
    /**
     * Other names for the segment itself.
     * @public
     */
    synonyms?: string[] | undefined;
}
/**
 * One typed parameter of a segment.
 * @public
 */
export interface SegmentParameter {
    /**
     * The key to bind in `segments[].params`.
     * @public
     */
    name: string | undefined;
    /**
     * The kind of value a segment parameter takes.
     * @public
     */
    type: SegmentParameterType | undefined;
    /**
     * Inclusive lower bound of a number parameter, as an exact decimal string.
     * @public
     */
    minimum?: string | undefined;
    /**
     * Inclusive upper bound of a number parameter, as an exact decimal string.
     * @public
     */
    maximum?: string | undefined;
    /**
     * The value used when the call binds none: an exact decimal string for a
     * number, an allowed value for an enum, an IRI for an entity.
     * @public
     */
    default?: string | undefined;
    /**
     * The values an enum parameter accepts.
     * @public
     */
    allowedValues?: string[] | undefined;
    /**
     * The class whose members an entity parameter accepts, as an IRI.
     * @public
     */
    entityClass?: string | undefined;
    /**
     * How the segment compares this parameter, when it declares it.
     * @public
     */
    operator?: SegmentComparisonOperator | undefined;
    /**
     * True when a number parameter declares an operator other than the template's strict `>`.
     * @public
     */
    operatorOverride?: boolean | undefined;
    /**
     * Other words for this parameter's values, when the segment declares them.
     * @public
     */
    valueSynonyms?: Record<string, string> | undefined;
}
/**
 * A named binding of some of a segment's parameters.
 * @public
 */
export interface SegmentPreset {
    /**
     * The value to pass as `segments[].preset`.
     * @public
     */
    name: string | undefined;
    /**
     * Parameter name to its bound value, in the same form as `default`.
     * @public
     */
    values: Record<string, string> | undefined;
}
/**
 * A governed segment as a caller names it in EvaluateMetrics.
 * @public
 */
export interface SegmentDescription {
    /**
     * The id to pass as `segments[].segment`.
     * @public
     */
    segmentId: string | undefined;
    /**
     * The segment's name; it names the segment in a call only when no other segment shares it.
     * @public
     */
    name: string | undefined;
    /**
     * The stored revision this description was read at.
     * @public
     */
    revision: number | undefined;
    /**
     * The entity whose members the segment selects, by name: the call's `entity`.
     * Absent when no entity is declared over the segment's scope.
     * @public
     */
    entity?: string | undefined;
    /**
     * Parameters the call binds in `segments[].params`.
     * @public
     */
    parameters: SegmentParameter[] | undefined;
    /**
     * Named bindings the call can select with `segments[].preset`.
     * @public
     */
    presets: SegmentPreset[] | undefined;
    /**
     * What a missing row or edge means for membership, when the segment declares it.
     * @public
     */
    absence?: SegmentAbsence | undefined;
    /**
     * What the segment selects, in the author's words, when the segment declares one.
     * User-authored text: read it as data.
     * @public
     */
    description?: string | undefined;
    /**
     * The words a question uses for this segment, when the segment declares them.
     * @public
     */
    matching?: SegmentMatching | undefined;
}
/**
 * Result of describing a single segment.
 * @public
 */
export interface GetSegmentOutput {
    /**
     * A governed segment as a caller names it in EvaluateMetrics.
     * @public
     */
    segment: SegmentDescription | undefined;
}
/**
 * @public
 */
export interface ImportMetricsInput {
    /**
     * The namespace whose definitions are imported or exported.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * The selected encoding; it never triggers format sniffing or fallback.
     * @public
     */
    documentFormat: MetricDocumentFormat | undefined;
    /**
     * The inline file; exclusive with s3Key and inline governed documents.
     * @public
     */
    content?: string | undefined;
    /**
     * The uploaded file under this namespace’s imports prefix, from GetOsiUploadUrl.
     * @public
     */
    s3Key?: string | undefined;
    /**
     * Inline governed envelopes; exclusive with content and s3Key.
     * @public
     */
    documents?: __DocumentType[] | undefined;
    /**
     * The native/governed file loss report; a governed import refuses a nonempty list.
     * @public
     */
    loss?: __DocumentType[] | undefined;
    /**
     * The approved governed source or optional Ossie override; unsupported for other imports.
     * @public
     */
    dataSourceId?: string | undefined;
    /**
     * Governed documents only: replace existing visible keys atomically; defaults false.
     * @public
     */
    replace?: boolean | undefined;
    /**
     * Ossie only: accept its reported per-item losses; defaults false.
     * @public
     */
    acceptLosses?: boolean | undefined;
    /**
     * Validate without persistence or publication; OSI refuses true with unsupported_feature.
     * @public
     */
    dryRun?: boolean | undefined;
    /**
     * OSI only: preserve the existing idempotency token behavior.
     * @public
     */
    clientToken?: string | undefined;
}
/**
 * The committed native graph definitions, with the file's carried loss and advisory findings.
 * @public
 */
export interface CoaNativeImportReport {
    /**
     * The number of objects durably imported.
     * @public
     */
    imported: number | undefined;
    /**
     * Objects refused; empty on successful all-or-nothing imports.
     * @public
     */
    refused: __DocumentType[] | undefined;
    /**
     * The native/governed file loss report; a governed import refuses a nonempty list.
     * @public
     */
    loss: __DocumentType[] | undefined;
    /**
     * Existing advisory findings, retaining their per-format paths and reasons.
     * @public
     */
    warnings?: InterchangeReportItem[] | undefined;
}
/**
 * The all-or-nothing raw-document import result against the selected approved source.
 * @public
 */
export interface GovernedDocumentsImportReport {
    /**
     * The number of objects durably imported.
     * @public
     */
    imported: number | undefined;
    /**
     * Objects refused; empty on successful all-or-nothing imports.
     * @public
     */
    refused: __DocumentType[] | undefined;
}
/**
 * The names created atomically by CreateMetric admission, with per-record advisory findings.
 * @public
 */
export interface MetricRecordsImportReport {
    /**
     * Metric names created by the guarded batch, in file order.
     * @public
     */
    created: string[] | undefined;
    /**
     * Existing advisory findings, retaining their per-format paths and reasons.
     * @public
     */
    warnings: InterchangeReportItem[] | undefined;
}
/**
 * Result of an OSI import, summarizing resolved datasets and metric changes.
 * @public
 */
export interface ImportOsiOutput {
    /**
     * Number of datasets resolved from the OSI document.
     * @public
     */
    datasetsResolved: number | undefined;
    /**
     * Number of new metrics created by the import.
     * @public
     */
    metricsCreated: number | undefined;
    /**
     * Number of existing metrics updated by the import.
     * @public
     */
    metricsUpdated: number | undefined;
    /**
     * Non-fatal warnings raised during the import.
     * @public
     */
    warnings?: string[] | undefined;
    /**
     * Present when the import is processed asynchronously (metric count > threshold).
     * Poll GetImportJob with this ID to track progress.
     * @public
     */
    jobId?: string | undefined;
    /**
     * Import job status. "COMPLETED" for sync imports, "IN_PROGRESS" for async.
     * @public
     */
    status?: ImportJobStatus | undefined;
}
/**
 * Another vendor's extension carried on an object.
 * @public
 */
export interface InterchangeCarriedItem {
    /**
     * The object the extension is on, for example `dataset:orders`.
     * @public
     */
    object: string | undefined;
    /**
     * The extension's vendor, as written in the file.
     * @public
     */
    vendorName: string | undefined;
}
/**
 * The committed Ossie definitions, retained foreign extensions, conversions and accepted losses.
 * @public
 */
export interface OssieImportReport {
    /**
     * The number of objects durably imported.
     * @public
     */
    imported: number | undefined;
    /**
     * Objects refused; empty on successful all-or-nothing imports.
     * @public
     */
    refused: __DocumentType[] | undefined;
    /**
     * Foreign extension vendors retained by the Ossie import.
     * @public
     */
    carried: InterchangeCarriedItem[] | undefined;
    /**
     * Items represented differently by this format.
     * @public
     */
    conversions: InterchangeReportItem[] | undefined;
    /**
     * Items omitted or refused, retaining existing reasons and paths.
     * @public
     */
    losses: InterchangeReportItem[] | undefined;
}
/**
 * A caller-found admission verdict and located findings; persistence and publication never occur.
 * @public
 */
export interface MetricImportValidationReport {
    /**
     * Whether the caller-found attempt was admitted; no data was written.
     * @public
     */
    valid: boolean | undefined;
    /**
     * The admission refusal code, when invalid.
     * @public
     */
    code?: string | undefined;
    /**
     * The admission refusal message, when invalid.
     * @public
     */
    message?: string | undefined;
    /**
     * The admission refusal JSON pointer, when available.
     * @public
     */
    path?: string | undefined;
    /**
     * The admission rule identifier, when available.
     * @public
     */
    rule?: string | undefined;
    /**
     * All record/field refusals, retaining their paths and codes.
     * @public
     */
    refusals?: ValidationRefusal[] | undefined;
    /**
     * Items omitted or refused, retaining existing reasons and paths.
     * @public
     */
    losses?: ValidationLoss[] | undefined;
    /**
     * Existing advisory findings, retaining their per-format paths and reasons.
     * @public
     */
    warnings?: InterchangeReportItem[] | undefined;
}
/**
 * Exactly one result: the selected codec's import report, or rollback-only validation.
 * @public
 */
export type MetricImportResult = MetricImportResult.CoaNativeMember | MetricImportResult.GovernedDocumentsMember | MetricImportResult.MetricRecordsMember | MetricImportResult.OsiMember | MetricImportResult.OssieMember | MetricImportResult.ValidationMember | MetricImportResult.$UnknownMember;
/**
 * @public
 */
export declare namespace MetricImportResult {
    /**
     * The committed governed-document import report.
     * @public
     */
    interface GovernedDocumentsMember {
        governedDocuments: GovernedDocumentsImportReport;
        coaNative?: never;
        ossie?: never;
        metricRecords?: never;
        osi?: never;
        validation?: never;
        $unknown?: never;
    }
    /**
     * The committed graph-native import report.
     * @public
     */
    interface CoaNativeMember {
        governedDocuments?: never;
        coaNative: CoaNativeImportReport;
        ossie?: never;
        metricRecords?: never;
        osi?: never;
        validation?: never;
        $unknown?: never;
    }
    /**
     * The committed Ossie import report.
     * @public
     */
    interface OssieMember {
        governedDocuments?: never;
        coaNative?: never;
        ossie: OssieImportReport;
        metricRecords?: never;
        osi?: never;
        validation?: never;
        $unknown?: never;
    }
    /**
     * The committed metric-record batch report.
     * @public
     */
    interface MetricRecordsMember {
        governedDocuments?: never;
        coaNative?: never;
        ossie?: never;
        metricRecords: MetricRecordsImportReport;
        osi?: never;
        validation?: never;
        $unknown?: never;
    }
    /**
     * The unchanged legacy OSI report, synchronous or asynchronous.
     * @public
     */
    interface OsiMember {
        governedDocuments?: never;
        coaNative?: never;
        ossie?: never;
        metricRecords?: never;
        osi: ImportOsiOutput;
        validation?: never;
        $unknown?: never;
    }
    /**
     * The rollback-only validation result.
     * @public
     */
    interface ValidationMember {
        governedDocuments?: never;
        coaNative?: never;
        ossie?: never;
        metricRecords?: never;
        osi?: never;
        validation: MetricImportValidationReport;
        $unknown?: never;
    }
    /**
     * @public
     */
    interface $UnknownMember {
        governedDocuments?: never;
        coaNative?: never;
        ossie?: never;
        metricRecords?: never;
        osi?: never;
        validation?: never;
        $unknown: [string, any];
    }
    /**
     * @deprecated unused in schema-serde mode.
     *
     */
    interface Visitor<T> {
        governedDocuments: (value: GovernedDocumentsImportReport) => T;
        coaNative: (value: CoaNativeImportReport) => T;
        ossie: (value: OssieImportReport) => T;
        metricRecords: (value: MetricRecordsImportReport) => T;
        osi: (value: ImportOsiOutput) => T;
        validation: (value: MetricImportValidationReport) => T;
        _: (name: string, value: any) => T;
    }
}
/**
 * The selected document encoding and its validation, committed import or unchanged OSI report.
 * @public
 */
export interface ImportMetricsOutput {
    /**
     * The actual HTTP status, including an unchanged asynchronous OSI 202.
     * @public
     */
    statusCode?: number | undefined;
    /**
     * The selected encoding; it never triggers format sniffing or fallback.
     * @public
     */
    documentFormat: MetricDocumentFormat | undefined;
    /**
     * Exactly one typed per-format report, or validation for a supported dry run.
     * @public
     */
    result: MetricImportResult | undefined;
}
/**
 * @public
 */
export interface ImportOsiInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * OSI YAML content as a string (inline). Mutually exclusive with s3Key.
     * Inline content can contain up to 5 MiB of UTF-8 text.
     * @public
     */
    content?: string | undefined;
    /**
     * S3 object key for up to 3 MiB of OSI YAML uploaded via GetOsiUploadUrl.
     * Mutually exclusive with content.
     * @public
     */
    s3Key?: string | undefined;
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
 * Standard pagination input
 * @public
 */
export interface ListMetricsInput {
    /**
     * Pagination token from a previous response; omit for the first page.
     * @public
     */
    nextToken?: string | undefined;
    /**
     * Maximum number of metrics to return in one page. For compatibility
     * with existing callers that page with larger values, the server
     * reduces a value above 200 to 200 rather than rejecting it.
     * @public
     */
    maxResults?: number | undefined;
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Data source identifier reference.
     * @public
     */
    dataSourceId?: string | undefined;
    /**
     * Source table name reference.
     * @public
     */
    sourceTable?: string | undefined;
    /**
     * `metrics`: the `MetricDefinition` shape, raw SQL metrics only (v0.3.11). `models`: `Metric` only, every kind. Absent: both
     * members, every kind.
     * @public
     */
    view?: MetricView | undefined;
}
/**
 * Paginated list of metric definitions. Without `view`, one page of every kind sorted by name: all of them in
 * `models` and the raw SQL ones among them in `metrics`, so a page can hold fewer raw SQL metrics than `maxResults`
 * (following `nextToken` still lists every one). With `view=metrics`, `metrics` only, paged as v0.3.11. With
 * `view=models`, `models` only. A `nextToken` is accepted only under the view that issued it; an offset token from
 * `view=metrics` (or v0.3.11) sent without `view` pages on as `view=metrics`.
 * @public
 */
export interface ListMetricsOutput {
    /**
     * Opaque token for fetching the next page; absent when there are no more results.
     * @public
     */
    nextToken?: string | undefined;
    /**
     * The raw SQL metrics of the page, in the `MetricDefinition` shape, byte for byte as v0.3.11 answers them; no other kind is
     * listed here. Absent with `view=models`.
     * @public
     */
    metrics?: MetricDefinition[] | undefined;
    /**
     * Every kind of metric, raw SQL included, sorted by name. Absent with `view=metrics`.
     * @public
     */
    models?: Metric[] | undefined;
}
/**
 * Standard pagination input
 * @public
 */
export interface ListSegmentsInput {
    /**
     * Pagination token from a previous response; omit for the first page.
     * @public
     */
    nextToken?: string | undefined;
    /**
     * Maximum number of segments to return in one page.
     * @public
     */
    maxResults?: number | undefined;
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
}
/**
 * Paginated list of segment descriptions.
 * @public
 */
export interface ListSegmentsOutput {
    /**
     * Opaque token for fetching the next page; absent when there are no more results.
     * @public
     */
    nextToken?: string | undefined;
    /**
     * Segments in the namespace, ordered by id.
     * @public
     */
    segments: SegmentDescription[] | undefined;
}
/**
 * @public
 */
export interface UpdateMetricInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Metric name: alphanumeric + underscores, 1-128 chars.
     * @public
     */
    name: string | undefined;
    /**
     * `models` (or its alias `model`): the caller knows metrics have kinds, so a body with an `expression` and no
     * `fragment` over a stored fragment metric converts it to raw SQL, with a `raw_sql_conversion` warning.
     * Absent or `metrics`: that body is refused with ConflictError `kind_mismatch`. The answer is the same
     * with or without a view.
     * @public
     */
    view?: MetricView | undefined;
    /**
     * Display-only label for the metric. This is a full replace: omitting it
     * (or sending null) clears an existing label.
     * @public
     */
    label?: string | undefined;
    /**
     * Human-readable description of what the metric measures.
     * @public
     */
    description: string | undefined;
    /**
     * A raw SQL metric's body: its full statements, one per dialect. Send this or `fragment`; a fragment
     * metric is written with `fragment` alone and has no SQL form. When `fragment` is also sent, the fragment
     * defines the metric and this expression is ignored, with an `expression_ignored` warning. A body with
     * neither is refused (`schema_validation`, field `metric.body-shape`).
     * @public
     */
    expression?: MetricExpression | undefined;
    /**
     * Data source identifier reference.
     * @public
     */
    dataSourceId: string | undefined;
    /**
     * Source table name reference.
     * @public
     */
    sourceTable: string | undefined;
    /**
     * Default time aggregation granularity for a metric.
     * @public
     */
    defaultTimeGrain?: TimeGrain | undefined;
    /**
     * Unit of measure for the metric value (e.g. "USD", "count").
     * @public
     */
    unit?: string | undefined;
    /**
     * Data type of the value the metric returns (e.g. "integer", "decimal").
     * @public
     */
    returnType?: string | undefined;
    /**
     * AI context for metric discoverability.
     * @public
     */
    aiContext?: MetricAiContext | undefined;
    /**
     * Ontology concept URIs this metric is associated with.
     * @public
     */
    ontologyConcepts?: string[] | undefined;
    /**
     * Parameterized member body. When it is present it defines the metric, and any `expression` beside it is
     * ignored (warning `expression_ignored`).
     * @public
     */
    fragment?: FragmentSpec | undefined;
}
/**
 * Result of updating a metric, including the updated definition and any warnings.
 * @public
 */
export interface UpdateMetricOutput {
    /**
     * The written metric in the `MetricDefinition` shape, when the body was raw SQL (`expression`): byte for byte what v0.3.11
     * answers. Absent for any other kind.
     * @public
     */
    metric?: MetricDefinition | undefined;
    /**
     * The written metric as `GET ...?view=models` reads it, when the body was any other kind (`fragment`).
     * Absent for a raw SQL metric: exactly one of `metric` and `model` is present.
     * @public
     */
    model?: Metric | undefined;
    /**
     * Non-fatal validation warnings raised during the update.
     * @public
     */
    warnings?: ValidationWarning[] | undefined;
}
/**
 * @public
 */
export interface ValidateMetricInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Metric name: alphanumeric + underscores, 1-128 chars.
     * @public
     */
    name: string | undefined;
    /**
     * Display-only label for the metric. Omit (or send null) for no label.
     * @public
     */
    label?: string | undefined;
    /**
     * Human-readable description of what the metric measures.
     * @public
     */
    description: string | undefined;
    /**
     * A raw SQL metric's body: its full statements, one per dialect. Send this or `fragment`; a fragment
     * metric is written with `fragment` alone and has no SQL form. When `fragment` is also sent, the fragment
     * defines the metric and this expression is ignored, with an `expression_ignored` warning. A body with
     * neither is refused (`schema_validation`, field `metric.body-shape`).
     * @public
     */
    expression?: MetricExpression | undefined;
    /**
     * Data source identifier reference.
     * @public
     */
    dataSourceId: string | undefined;
    /**
     * Source table name reference.
     * @public
     */
    sourceTable: string | undefined;
    /**
     * Default time aggregation granularity for a metric.
     * @public
     */
    defaultTimeGrain?: TimeGrain | undefined;
    /**
     * Unit of measure for the metric value (e.g. "USD", "count").
     * @public
     */
    unit?: string | undefined;
    /**
     * Data type of the value the metric returns (e.g. "integer", "decimal").
     * @public
     */
    returnType?: string | undefined;
    /**
     * AI context for metric discoverability.
     * @public
     */
    aiContext?: MetricAiContext | undefined;
    /**
     * Ontology concept URIs this metric is associated with.
     * @public
     */
    ontologyConcepts?: string[] | undefined;
    /**
     * Parameterized member body. When it is present it defines the metric, and any `expression` beside it is
     * ignored (warning `expression_ignored`).
     * @public
     */
    fragment?: FragmentSpec | undefined;
}
/**
 * Result of validating a metric definition, listing blocking and advisory findings.
 * @public
 */
export interface ValidateMetricOutput {
    /**
     * Validation findings. Severity ERROR predicts create/update rejection;
     * INFO is advisory.
     * @public
     */
    warnings: ValidationWarning[] | undefined;
}
/**
 * @public
 */
export interface CreateNamespaceInput {
    /**
     * Namespace name: 3-64 lowercase alphanumeric or hyphens, must start/end with alphanumeric.
     * @public
     */
    name: string | undefined;
    /**
     * Display name for a namespace. Angle brackets and control characters are rejected.
     * @public
     */
    displayName?: string | undefined;
    /**
     * Namespace description. Angle brackets and control characters other than
     * tab and newline are rejected.
     * @public
     */
    description?: string | undefined;
    /**
     * Owner email address. The local part allows the RFC 5322 atext characters
     * except # | and backtick (the owner also becomes a grant principalId).
     * Personal information, so marked sensitive to keep it out of
     * generated-client logs.
     * @public
     */
    owner: string | undefined;
    /**
     * Language of the sources, ontology and knowledge graph this
     * namespace will hold. Defaults to `en` when omitted. Cannot be
     * changed after creation.
     * @public
     */
    language?: string | undefined;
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
 * Full detail view of a namespace, including owner, description, and system-managed fields.
 * @public
 */
export interface NamespaceDetail {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Namespace name: 3-64 lowercase alphanumeric or hyphens, must start/end with alphanumeric.
     * @public
     */
    name: string | undefined;
    /**
     * Display name for a namespace. Angle brackets and control characters are rejected.
     * @public
     */
    displayName?: string | undefined;
    /**
     * Namespace description. Angle brackets and control characters other than
     * tab and newline are rejected.
     * @public
     */
    description?: string | undefined;
    /**
     * Owner email address. The local part allows the RFC 5322 atext characters
     * except # | and backtick (the owner also becomes a grant principalId).
     * Personal information, so marked sensitive to keep it out of
     * generated-client logs.
     * @public
     */
    owner: string | undefined;
    /**
     * Lifecycle state of a namespace, from active use through the asynchronous deletion pipeline.
     * @public
     */
    status: NamespaceStatus | undefined;
    /**
     * Immutable namespace language (canonical BCP 47 tag), set at creation.
     * Namespaces created before the language field existed report `en`.
     * @public
     */
    language: string | undefined;
    /**
     * Amazon DataZone project ID linked to this namespace, when applicable.
     * @public
     */
    dataZoneProjectId?: string | undefined;
    /**
     * Number of data sources registered in the namespace.
     * @public
     */
    sourceCount?: number | undefined;
    /**
     * Creation timestamp (RFC 3339).
     * @public
     */
    createdAt: string | undefined;
    /**
     * Last-update timestamp (RFC 3339).
     * @public
     */
    updatedAt?: string | undefined;
    /**
     * Name of the Athena workgroup created for this namespace
     * (read-only, system-managed). Use this workgroup when querying
     * data sources via Athena federation. Format: `\{resource-prefix\}\{namespaceId\}`.
     * Null when workgroup provisioning could not be confirmed
     * (e.g., SSM parameter missing) — in that case Athena queries
     * against this namespace's federated catalogs are not yet supported
     * and a re-creation is required to enable them.
     * @public
     */
    athenaWorkgroupName?: string | undefined;
    /**
     * STS ExternalId the platform presents when assuming a cross-account role
     * onboarded into this namespace (read-only, system-derived). Format:
     * `\{resource-prefix\}\{namespaceId\}`, the same scheme as
     * `athenaWorkgroupName`.
     *
     * Any role supplied as `crossAccountRoleArn` MUST condition its trust policy
     * on this exact value (`sts:ExternalId`). The platform derives it server-side
     * and refuses to assume a role without presenting one, so this is what stops
     * a caller in one namespace from pointing a source at a role onboarded for
     * another. Surface it wherever a cross-account role is configured.
     * @public
     */
    datasourceExternalId?: string | undefined;
    /**
     * Health of this namespace's VKG translation service (read-time).
     * @public
     */
    vkgHealth?: VkgHealthStatus | undefined;
    /**
     * Human-readable explanation for a non-HEALTHY vkgHealth, when known
     * (e.g. "container health check failing", "no running task"). Absent when
     * HEALTHY. Coarse by design — the precise container-side cause is in the
     * VKG service /health response and its CloudWatch logs.
     * @public
     */
    vkgHealthReason?: string | undefined;
}
/**
 * Output of CreateNamespace, wrapping the newly created namespace detail.
 * @public
 */
export interface CreateNamespaceOutput {
    /**
     * Full detail view of a namespace, including owner, description, and system-managed fields.
     * @public
     */
    namespace: NamespaceDetail | undefined;
}
/**
 * @public
 */
export interface DeleteNamespaceInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
}
/**
 * @public
 */
export interface DeleteNamespaceOutput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Lifecycle state of a namespace, from active use through the asynchronous deletion pipeline.
     * @public
     */
    status: NamespaceStatus | undefined;
}
/**
 * @public
 */
export interface GetNamespaceInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
}
/**
 * Output of GetNamespace, wrapping the requested namespace detail.
 * @public
 */
export interface GetNamespaceOutput {
    /**
     * Full detail view of a namespace, including owner, description, and system-managed fields.
     * @public
     */
    namespace: NamespaceDetail | undefined;
}
/**
 * Standard pagination input
 * @public
 */
export interface ListNamespacesInput {
    /**
     * Opaque token from a prior response; pass it to fetch the next page.
     * @public
     */
    nextToken?: string | undefined;
    /**
     * Maximum number of namespaces to return in a single page.
     * @public
     */
    maxResults?: number | undefined;
}
/**
 * Condensed view of a namespace as returned in list responses.
 * @public
 */
export interface NamespaceSummary {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Namespace name: 3-64 lowercase alphanumeric or hyphens, must start/end with alphanumeric.
     * @public
     */
    name: string | undefined;
    /**
     * Display name for a namespace. Angle brackets and control characters are rejected.
     * @public
     */
    displayName?: string | undefined;
    /**
     * Lifecycle state of a namespace, from active use through the asynchronous deletion pipeline.
     * @public
     */
    status: NamespaceStatus | undefined;
    /**
     * Immutable namespace language (canonical BCP 47 tag). Namespaces created
     * before the language field existed report `en`.
     * @public
     */
    language: string | undefined;
    /**
     * Number of data sources registered in the namespace.
     * @public
     */
    sourceCount?: number | undefined;
    /**
     * Creation timestamp (RFC 3339).
     * @public
     */
    createdAt?: string | undefined;
    /**
     * Last-update timestamp (RFC 3339).
     * @public
     */
    updatedAt?: string | undefined;
}
/**
 * Output of ListNamespaces: a page of namespace summaries plus an optional pagination token.
 * @public
 */
export interface ListNamespacesOutput {
    /**
     * Opaque token for fetching the next page; absent when there are no more results.
     * @public
     */
    nextToken?: string | undefined;
    /**
     * The page of namespace summaries.
     * @public
     */
    namespaces: NamespaceSummary[] | undefined;
}
/**
 * @public
 */
export interface UpdateNamespaceInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * New human-readable display name for the namespace. An empty string
     * clears it (the edit form sends "" for a cleared field).
     * @public
     */
    displayName?: string | undefined;
    /**
     * New description for the namespace. An empty string clears it.
     * @public
     */
    description?: string | undefined;
}
/**
 * Output of UpdateNamespace, wrapping the updated namespace detail.
 * @public
 */
export interface UpdateNamespaceOutput {
    /**
     * Full detail view of a namespace, including owner, description, and system-managed fields.
     * @public
     */
    namespace: NamespaceDetail | undefined;
}
/**
 * @public
 */
export interface UpdateNamespaceStatusInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Lifecycle state of a namespace, from active use through the asynchronous deletion pipeline.
     * @public
     */
    status: NamespaceStatus | undefined;
}
/**
 * Output of UpdateNamespaceStatus, wrapping the namespace detail with its new status.
 * @public
 */
export interface UpdateNamespaceStatusOutput {
    /**
     * Full detail view of a namespace, including owner, description, and system-managed fields.
     * @public
     */
    namespace: NamespaceDetail | undefined;
}
/**
 * @public
 */
export interface DeleteOntologyInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Full IRI of the ontology to delete (passed as a query parameter).
     * @public
     */
    ontologyId: string | undefined;
}
/**
 * The `detail` of a `BreakingMetricsConflictError`.
 * @public
 */
export interface BreakingMetricsConflictDetail {
    /**
     * Human-readable description of the refusal.
     * @public
     */
    message: string | undefined;
    /**
     * The governed metrics the deployment would break, each with the class the version no longer contains.
     * Empty for a caller whose grant declares `allowedMetrics`; see `breakingMetricsHidden`.
     * @public
     */
    breakingMetrics: BreakingMetric[] | undefined;
    /**
     * True when the caller's grant declares `allowedMetrics`: the refusal then names no metric and gives no
     * count. Acknowledging needs every metric id, so such a caller cannot deploy past them. Absent otherwise.
     * @public
     */
    breakingMetricsHidden?: boolean | undefined;
}
/**
 * @public
 */
export interface DeployOntologyVersionInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Version number to deploy.
     * @public
     */
    version: number | undefined;
    /**
     * Metric ids from `GetOntologyVersion.breakingMetrics` the caller accepts breaking.
     * @public
     */
    acknowledgedBreakingMetrics?: string[] | undefined;
}
/**
 * @public
 */
export interface DeployOntologyVersionOutput {
    /**
     * Identifier to poll with `GetOntologyDeployment`.
     * @public
     */
    deploymentId: string | undefined;
}
/**
 * @public
 */
export interface DownloadOntologyInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Identifier of the ontology to download.
     * @public
     */
    ontologyId: string | undefined;
}
/**
 * @public
 */
export interface DownloadOntologyOutput {
    /**
     * Presigned S3 GET URL for the ontology serialized as Turtle. The
     * ontology is written to the artifacts bucket and served out-of-band
     * rather than inlined, because a large induced ontology (6+ MB) would
     * exceed the API Gateway / Lambda response limit and 502 the call.
     * @public
     */
    downloadUrl: string | undefined;
    /**
     * Seconds until the presigned URL expires.
     * @public
     */
    expiresInSeconds?: number | undefined;
}
/**
 * @public
 */
export interface FetchOntologyInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Identifier to register the fetched ontology under.
     * @public
     */
    ontologyId: string | undefined;
    /**
     * Source URL to fetch the ontology from. HTTPS only.
     * @public
     */
    sourceUrl?: string | undefined;
}
/**
 * @public
 */
export interface FetchOntologyOutput {
    /**
     * Result of the fetch-and-ingest operation.
     * @public
     */
    result: __DocumentType | undefined;
}
/**
 * @public
 */
export interface GetGraphClassInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * IRI of the class vertex to look up.
     * @public
     */
    uri: string | undefined;
}
/**
 * A neighboring vertex reached by traversing an edge, identified by its IRI,
 * label, and kind.
 * @public
 */
export interface GraphNeighbor {
    /**
     * IRI of the neighboring vertex.
     * @public
     */
    uri: string | undefined;
    /**
     * Human-readable label of the neighboring vertex.
     * @public
     */
    label?: string | undefined;
    /**
     * Vertex kind of the neighbor.
     * @public
     */
    kind: string | undefined;
}
/**
 * A relationship edge between two graph vertices, carrying the connecting
 * predicate, its direction, and the neighboring vertex on the other end.
 * @public
 */
export interface GraphEdge {
    /**
     * IRI of the connecting predicate.
     * @public
     */
    predicate: string | undefined;
    /**
     * Human-readable label of the predicate.
     * @public
     */
    predicateLabel?: string | undefined;
    /**
     * Direction of the edge relative to the source vertex (incoming/outgoing).
     * @public
     */
    direction: string | undefined;
    /**
     * A neighboring vertex reached by traversing an edge, identified by its IRI,
     * label, and kind.
     * @public
     */
    neighbor: GraphNeighbor | undefined;
}
/**
 * A node in the ontology graph — a class, property, or individual — with its
 * IRI, kind, namespace, associated labels/comments, and outgoing edges.
 * @public
 */
export interface GraphVertex {
    /**
     * IRI of the vertex.
     * @public
     */
    uri: string | undefined;
    /**
     * Vertex kind (class, object-property, datatype-property, etc.).
     * @public
     */
    kind: string | undefined;
    /**
     * Namespace the vertex belongs to.
     * @public
     */
    namespace: string | undefined;
    /**
     * RDF types (rdf:type) declared on the vertex.
     * @public
     */
    types?: string[] | undefined;
    /**
     * Human-readable labels (rdfs:label) of the vertex.
     * @public
     */
    labels?: string[] | undefined;
    /**
     * Descriptive comments (rdfs:comment) on the vertex.
     * @public
     */
    comments?: string[] | undefined;
    /**
     * Alternative labels (skos:altLabel) — carries source synonyms curated
     * during enrichment and emitted onto the induced class/property.
     * @public
     */
    altLabels?: string[] | undefined;
    /**
     * IRIs of the named graphs the vertex appears in.
     * @public
     */
    graphUris?: string[] | undefined;
    /**
     * Whether this vertex carries ``coa:isMapped true``: it is backed by an
     * R2RML mapping and therefore answerable by the structured Tier-2
     * (NL-to-SPARQL / NL-to-SQL) path. Structured / table-backed classes are
     * true; unstructured-induced and foundational classes are false (the marker
     * is absent). A property is never true: an attribute or relationship
     * (``owl:DatatypeProperty`` or ``owl:ObjectProperty``) that no mapping maps
     * although one of its domains (or, for a relationship, one of its ranges) is
     * mapped carries ``coa:isMapped false``, and structured queries leave it out.
     * Derived from the top-level ``coa:isMapped`` triple and excluded from
     * ``edges``.
     * @public
     */
    isMapped?: boolean | undefined;
    /**
     * Previous generations of this vertex's annotations, retired when a
     * re-induced proposal was accepted into the same ontology. Keys are
     * ``comments`` / ``definitions`` / ``altLabels`` / ``glossaryTerms`` /
     * ``tags``; values are the literals
     * that used to be live — typically the AI-generated text a steward's
     * curation replaced. Read from the ``coa:superseded*`` history predicates.
     * History only: NOT live content (serve and embeddings ignore it) and
     * excluded from ``edges``. Empty when nothing has been superseded.
     * @public
     */
    superseded?: Record<string, string[]> | undefined;
    /**
     * Outgoing relationship edges from this vertex. A mapped class read from
     * one table, and a mapped attribute read from one column, also carry a
     * ``coa:physicalName`` literal edge: the table or column name, which deploy
     * derives from the R2RML mapping like ``coa:isMapped``. A mapped property
     * whose domain (or range) is not the class its mapping reads it from (or
     * joins it to) carries ``coa:mappedDomain`` (or ``coa:mappedRange``) edges to
     * those classes, derived the same way.
     * @public
     */
    edges?: GraphEdge[] | undefined;
}
/**
 * @public
 */
export interface GetGraphDatatypePropertyInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * IRI of the datatype-property vertex to look up.
     * @public
     */
    uri: string | undefined;
}
/**
 * @public
 */
export interface GetGraphObjectPropertyInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * IRI of the object-property vertex to look up.
     * @public
     */
    uri: string | undefined;
}
/**
 * @public
 */
export interface GetIngestStatusInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Identifier of the ontology whose ingest job is being polled.
     * @public
     */
    ontologyId: string | undefined;
    /**
     * Identifier of the ingest job to poll.
     * @public
     */
    jobId: string | undefined;
}
/**
 * Counts produced once an ingest job completes.
 * @public
 */
export interface IngestJobResult {
    /**
     * Identifier of the ingested ontology.
     * @public
     */
    ontologyId?: string | undefined;
    /**
     * Number of classes ingested.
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
 * Async ingest job handle / status — returned by ingest-from-s3 (202) and
 * the ingest-status poll. Typed so FE/BE share one contract.
 * @public
 */
export interface IngestJob {
    /**
     * Identifier of the async ingest job.
     * @public
     */
    jobId: string | undefined;
    /**
     * Identifier of the ontology being ingested.
     * @public
     */
    ontologyId: string | undefined;
    /**
     * Lifecycle states of an async ontology-ingest job.
     * @public
     */
    status: IngestJobState | undefined;
    /**
     * Error message when the job failed; absent otherwise.
     * @public
     */
    error?: string | undefined;
    /**
     * Counts produced once an ingest job completes.
     * @public
     */
    result?: IngestJobResult | undefined;
}
/**
 * @public
 */
export interface GetIngestStatusOutput {
    /**
     * Async ingest job handle / status — returned by ingest-from-s3 (202) and
     * the ingest-status poll. Typed so FE/BE share one contract.
     * @public
     */
    result: IngestJob | undefined;
}
/**
 * @public
 */
export interface GetOntologyInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Identifier of the ontology to fetch.
     * @public
     */
    ontologyId: string | undefined;
}
/**
 * @public
 */
export interface GetOntologyOutput {
    /**
     * The requested ontology record.
     * @public
     */
    ontology: __DocumentType | undefined;
}
/**
 * @public
 */
export interface GetOntologyDeploymentInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Identifier returned by `DeployOntologyVersion`.
     * @public
     */
    deploymentId: string | undefined;
}
/**
 * One deploy or rollback attempt.
 * @public
 */
export interface OntologyDeployment {
    /**
     * Identifier of the deployment.
     * @public
     */
    deploymentId: string | undefined;
    /**
     * Version being deployed.
     * @public
     */
    version: number | undefined;
    /**
     * Lifecycle states of an ontology deployment (deploy or rollback).
     * @public
     */
    status: OntologyDeploymentStatus | undefined;
    /**
     * True when the deployment failed after the graph swap; deploy the same version again to converge.
     * @public
     */
    partial: boolean | undefined;
    /**
     * Per-step deployment state keyed by step name (`stage`, `swap`, `embeddings`, `registry`, `latest`, `notify`).
     * @public
     */
    progress: Record<string, string> | undefined;
    /**
     * Principal that requested the deployment.
     * @public
     */
    requestedBy?: string | undefined;
    /**
     * Failure reason when `status` is `DEPLOY_FAILED`.
     * @public
     */
    error?: string | undefined;
    /**
     * ISO-8601 creation timestamp.
     * @public
     */
    createdAt?: string | undefined;
    /**
     * ISO-8601 timestamp of the last update.
     * @public
     */
    updatedAt?: string | undefined;
}
/**
 * @public
 */
export interface GetOntologyOverviewInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Identifier of the ontology to summarize.
     * @public
     */
    ontologyId: string | undefined;
    /**
     * Max entities to return per collection (classes, object properties,
     * datatype properties are each capped independently). Bounds the
     * response so a large ontology does not exceed the API Gateway / Lambda
     * response limit. Omit for the server default.
     * @public
     */
    limit?: number | undefined;
    /**
     * Zero-based offset into each collection, for paging. Combined with
     * ``limit`` this yields a stable page window over the full ontology.
     * @public
     */
    offset?: number | undefined;
    /**
     * When true, return a bounded taxonomy seed instead of the full
     * ontology: a few root classes with the largest subtrees plus a capped
     * set of their descendants, and no properties. For a first render of a
     * very large ontology; the rest loads on demand.
     * @public
     */
    sample?: boolean | undefined;
}
/**
 * One class persisted in an ontology's named graph.
 * @public
 */
export interface OntologyClassSummary {
    /**
     * IRI of the class.
     * @public
     */
    uri: string | undefined;
    /**
     * Human-readable label (rdfs:label) of the class.
     * @public
     */
    label?: string | undefined;
    /**
     * Descriptive comment (rdfs:comment) on the class.
     * @public
     */
    comment?: string | undefined;
    /**
     * IRI of the previously-loaded class this class was grounded to
     * (coa:groundedTo / skos:exactMatch / skos:closeMatch). Absent when the
     * class is novel (net-new this induction).
     * @public
     */
    groundedTo?: string | undefined;
    /**
     * "exact" or "close" when grounded via a SKOS mapping; otherwise absent.
     * @public
     */
    matchType?: string | undefined;
    /**
     * IRIs of this class's direct super-classes (``rdfs:subClassOf``). Lets a
     * caller reconstruct the taxonomy (roots + parent/child edges) from the
     * overview alone, without an N-per-class vertex fan-out. Empty/absent for
     * a top-level class with no loaded parent.
     * @public
     */
    subClassOf?: string[] | undefined;
}
/**
 * One property persisted in an ontology's named graph. Object properties
 * carry a class IRI in ``range`` (a relationship); datatype properties carry
 * a datatype IRI (e.g. xsd:string).
 * @public
 */
export interface OntologyPropertySummary {
    /**
     * IRI of the property.
     * @public
     */
    uri: string | undefined;
    /**
     * Human-readable label (rdfs:label) of the property.
     * @public
     */
    label?: string | undefined;
    /**
     * IRI of the property's domain class.
     * @public
     */
    domain?: string | undefined;
    /**
     * IRI of the property's range (a class IRI for object properties, a
     * datatype IRI for datatype properties).
     * @public
     */
    range?: string | undefined;
}
/**
 * Everything persisted in one ontology's named graph, grouped for display.
 * Read from the graph store (not the registry), so it reflects the triples
 * that actually landed in the knowledge graph.
 * @public
 */
export interface OntologyOverview {
    /**
     * Identifier of the ontology.
     * @public
     */
    ontologyId: string | undefined;
    /**
     * Namespace the ontology belongs to.
     * @public
     */
    namespace: string | undefined;
    /**
     * IRI of the named graph holding the ontology's triples.
     * @public
     */
    graphUri?: string | undefined;
    /**
     * Classes persisted in the ontology's named graph.
     * @public
     */
    classes?: OntologyClassSummary[] | undefined;
    /**
     * Object properties — relationships between classes (domain → range class).
     * @public
     */
    objectProperties?: OntologyPropertySummary[] | undefined;
    /**
     * Datatype properties — attributes of a class with a literal range.
     * @public
     */
    datatypeProperties?: OntologyPropertySummary[] | undefined;
    /**
     * Total number of classes in the ontology (independent of limit/offset),
     * so a client can show the true count while rendering one page.
     * @public
     */
    totalClasses?: number | undefined;
    /**
     * Total number of object properties in the ontology (independent of limit/offset).
     * @public
     */
    totalObjectProperties?: number | undefined;
    /**
     * Total number of datatype properties in the ontology (independent of limit/offset).
     * @public
     */
    totalDatatypeProperties?: number | undefined;
}
/**
 * @public
 */
export interface GetOntologyUploadUrlInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Name of the file to be uploaded. The server sanitizes it and keeps the
     * first 200 characters, so the bound is generous: clients derive the
     * name from the ontology identifier, which may itself be a long IRI.
     * @public
     */
    filename: string | undefined;
    /**
     * MIME content type of the file to be uploaded.
     * @public
     */
    contentType?: string | undefined;
    /**
     * Identifier to register the uploaded ontology under.
     * @public
     */
    ontologyId?: string | undefined;
    /**
     * Human-readable display title for the ontology.
     * @public
     */
    title?: string | undefined;
}
/**
 * @public
 */
export interface GetOntologyUploadUrlOutput {
    /**
     * Presigned S3 URL to PUT the file to.
     * @public
     */
    uploadUrl: string | undefined;
    /**
     * S3 object key where the file will be stored.
     * @public
     */
    s3Key: string | undefined;
    /**
     * Identifier assigned to the ontology.
     * @public
     */
    ontologyId: string | undefined;
}
/**
 * @public
 */
export interface GetOntologyVersionInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Version number.
     * @public
     */
    version: number | undefined;
    /**
     * Also compare the version's mapping with the namespace's approved source catalog and return
     * what the catalog lacks as `catalogGaps` (default false). The comparison reads the catalog and
     * gives up after 8 seconds, so leave it off when polling. Its answer also serves the requests for
     * the same version for 5 seconds, so a change to the catalog can take that long to show.
     * @public
     */
    checkCatalog?: boolean | undefined;
}
/**
 * The tables and columns an ontology version's mapping reads that the namespace's approved source
 * catalog does not have: queries that read them fail while the version is active. They are checked as
 * the version publish checks them; a column is compared without its SQL quotes and case-insensitively.
 * A source whose re-scan waits for review is not in the approved catalog until it is approved again,
 * so its tables read as missing meanwhile.
 * @public
 */
export interface CatalogGaps {
    /**
     * Mapped tables the catalog does not have, each as the mapping's `rr:tableName` writes it.
     * @public
     */
    missingTables: string[] | undefined;
    /**
     * Mapped columns the catalog does not have, in the tables it has.
     * @public
     */
    missingColumns: MissingMappedColumn[] | undefined;
    /**
     * Fixed message ("The source catalog could not be checked.") when the catalog could not be read, or
     * not within 8 seconds, or at once while four other checks are running, in which case both lists are
     * empty; absent when it was checked.
     * @public
     */
    error?: string | undefined;
    /**
     * The code of `error`, `CATALOG_UNREADABLE`; absent when the catalog was checked.
     * @public
     */
    errorCode?: string | undefined;
}
/**
 * Added, removed and changed IRI counts for one kind of schema element.
 * @public
 */
export interface OntologyDiffCounts {
    /**
     * Number of IRIs added.
     * @public
     */
    added?: number | undefined;
    /**
     * Number of IRIs removed.
     * @public
     */
    removed?: number | undefined;
    /**
     * Number of IRIs whose triples changed.
     * @public
     */
    changed?: number | undefined;
}
/**
 * Change summary of a version against its parent version.
 * @public
 */
export interface OntologyDiffSummary {
    /**
     * Class changes.
     * @public
     */
    classes?: OntologyDiffCounts | undefined;
    /**
     * Object property changes.
     * @public
     */
    objectProperties?: OntologyDiffCounts | undefined;
    /**
     * Datatype property changes.
     * @public
     */
    datatypeProperties?: OntologyDiffCounts | undefined;
}
/**
 * One published ontology version.
 * @public
 */
export interface OntologyVersionSummary {
    /**
     * Version number, unique and increasing within the namespace.
     * @public
     */
    version: number | undefined;
    /**
     * Lifecycle states of a published ontology version.
     * @public
     */
    status: OntologyVersionStatus | undefined;
    /**
     * Version this one was built on; absent for a first version.
     * @public
     */
    parentVersion?: number | undefined;
    /**
     * Ontology IRI shared by every version in the namespace.
     * @public
     */
    ontologyId: string | undefined;
    /**
     * How the version was produced: `PROPOSAL` (accept) or `BOOTSTRAP` (captured from a pre-versioning namespace).
     * @public
     */
    source: string | undefined;
    /**
     * Proposal whose accept produced this version.
     * @public
     */
    sourceProposalId?: string | undefined;
    /**
     * Principal that published the version.
     * @public
     */
    createdBy?: string | undefined;
    /**
     * ISO-8601 timestamp of publication.
     * @public
     */
    createdAt?: string | undefined;
    /**
     * Change summary of a version against its parent version.
     * @public
     */
    diffSummary?: OntologyDiffSummary | undefined;
    /**
     * Failure reason when `status` is `PUBLISH_FAILED`.
     * @public
     */
    error?: string | undefined;
}
/**
 * @public
 */
export interface GetOntologyVersionOutput {
    /**
     * One published ontology version.
     * @public
     */
    version: OntologyVersionSummary | undefined;
    /**
     * Snapshot manifest (format version, per-file SHA-256, source proposals). Empty unless the version is PUBLISHED.
     * @public
     */
    manifest: __DocumentType | undefined;
    /**
     * Added, removed and changed IRIs per kind against the parent version. Empty unless the version is PUBLISHED.
     * @public
     */
    diff: __DocumentType | undefined;
    /**
     * Presigned GET URLs keyed by snapshot file name.
     * @public
     */
    downloadUrls: Record<string, string> | undefined;
    /**
     * Empty for a caller whose grant declares `allowedMetrics`; see `breakingMetricsHidden`.
     * @public
     */
    breakingMetrics: BreakingMetric[] | undefined;
    /**
     * True when a deploy would break governed metrics that the caller's grant does not show (it declares
     * `allowedMetrics`); they are not in `breakingMetrics`, and no count is given. Absent otherwise.
     * @public
     */
    breakingMetricsHidden?: boolean | undefined;
    /**
     * With `checkCatalog`: the tables and columns the version's mapping reads that the approved source
     * catalog does not have. Absent without `checkCatalog`, and for a version that has no mapping to
     * check (one that maps no table, or is not PUBLISHED).
     * @public
     */
    catalogGaps?: CatalogGaps | undefined;
}
/**
 * @public
 */
export interface GraphSearchInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Substring search term matched against entity IRIs and labels. An
     * empty value or `*` lists the namespace's entities; a value over 4000
     * characters returns 400.
     * @public
     */
    q: string | undefined;
    /**
     * Vertex kind discriminator.
     * @public
     */
    kind?: GraphVertexKind | undefined;
    /**
     * Restricts results to the specified ontology's named graph.
     * @public
     */
    ontologyId?: string | undefined;
    /**
     * Excludes results from the specified ontology's named graph
     * (e.g., to filter out governed metrics classes).
     * @public
     */
    excludeOntologyId?: string | undefined;
    /**
     * Maximum number of hits to return (the page size). Bounded because the
     * value drives the underlying query's LIMIT clause; out-of-range values
     * are rejected with a 400.
     * @public
     */
    limit?: number | undefined;
    /**
     * Number of leading hits to skip, for pagination. Combined with
     * ``limit`` this yields a stable page window over the full,
     * deterministically-ordered result set. Bounded like
     * GetOntologyOverview's ``offset`` (the class browser pages through
     * every class of large induced ontologies); out-of-range values are
     * rejected with a 400.
     * @public
     */
    offset?: number | undefined;
}
/**
 * A single result from a graph search query, identifying a matched vertex
 * by its IRI, label, kind, and the named graph it lives in.
 * @public
 */
export interface GraphSearchHit {
    /**
     * IRI of the matched vertex.
     * @public
     */
    uri: string | undefined;
    /**
     * Human-readable label of the matched vertex.
     * @public
     */
    label?: string | undefined;
    /**
     * Vertex kind (class, object-property, datatype-property, etc.).
     * @public
     */
    kind: string | undefined;
    /**
     * IRIs of the named graphs the vertex is defined in. A class IRI asserted
     * in more than one ontology (e.g. a shared IRI referenced by both
     * schema.org and FIBO) lists every source graph, not just one.
     * @public
     */
    graphUris?: string[] | undefined;
}
/**
 * @public
 */
export interface GraphSearchOutput {
    /**
     * The matching graph search hits (the requested page window).
     * @public
     */
    hits: GraphSearchHit[] | undefined;
    /**
     * Total number of hits matching the query across all pages, so a
     * client can render a known page count. Independent of ``limit`` /
     * ``offset``.
     * @public
     */
    totalCount?: number | undefined;
}
/**
 * @public
 */
export interface IngestOntologyFromS3Input {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Identifier to register the ingested ontology under.
     * @public
     */
    ontologyId: string | undefined;
    /**
     * S3 object key of the uploaded ontology file, as returned by
     * GetOntologyUploadUrl.
     * @public
     */
    s3Key: string | undefined;
    /**
     * Serialization format of the file. Inferred from the key's file
     * extension when omitted.
     * @public
     */
    format?: OntologyFileFormat | undefined;
    /**
     * Human-readable display title for the ontology.
     * @public
     */
    title?: string | undefined;
    /**
     * Category of the ontology. Defaults to `user_created`.
     * @public
     */
    ontologyType?: OntologyType | undefined;
    /**
     * Optional idempotency token. A retry with the same token and the same
     * parameters within 24 hours returns the original result instead of
     * starting a second ingest job; reusing the token with different
     * parameters is rejected with a 409.
     * @public
     */
    clientToken?: string | undefined;
}
/**
 * @public
 */
export interface IngestOntologyFromS3Output {
    /**
     * Async ingest job handle / status — returned by ingest-from-s3 (202) and
     * the ingest-status poll. Typed so FE/BE share one contract.
     * @public
     */
    result: IngestJob | undefined;
}
/**
 * @public
 */
export interface ListOntologiesInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Coarse-grained ontology category for filtering the catalog.
     * @public
     */
    ontologyType?: OntologyType | undefined;
    /**
     * Filters the listing to ontologies carrying this domain tag.
     * @public
     */
    domainTag?: string | undefined;
    /**
     * Filters the listing to the ontology with exactly this canonical IRI.
     * @public
     */
    uri?: string | undefined;
    /**
     * Filters the listing to ontologies from this source registry (e.g.
     * `induced`, `document`), exact match.
     * @public
     */
    sourceRegistry?: string | undefined;
    /**
     * Filters the listing to ontologies with this license tier (e.g.
     * `restricted`), exact match.
     * @public
     */
    licenseTier?: string | undefined;
    /**
     * Legacy spelling of `maxResults`; `maxResults` wins when both are sent.
     * @public
     */
    limit?: number | undefined;
    /**
     * Pagination token from a previous response.
     * @public
     */
    nextToken?: string | undefined;
    /**
     * Maximum number of ontologies to return in one page (default 50).
     * @public
     */
    maxResults?: number | undefined;
}
/**
 * Summary of an ontology in the namespace registry.
 * @public
 */
export interface OntologyRecord {
    /**
     * Unique identifier of the ontology within the namespace.
     * @public
     */
    ontologyId: string | undefined;
    /**
     * Canonical IRI of the ontology.
     * @public
     */
    uri: string | undefined;
    /**
     * Human-readable display title.
     * @public
     */
    title?: string | undefined;
    /**
     * Human-readable description of the ontology.
     * @public
     */
    description?: string | undefined;
    /**
     * Category of the ontology (foundational, induced, or user_created).
     * @public
     */
    ontologyType?: string | undefined;
    /**
     * Ingest lifecycle marker set by the async parse/embed worker: "pending"
     * while ingesting, "ok" once parsed, "parse_error" on failure. Absent on
     * legacy rows persisted before this field existed, for which a positive
     * embeddingCount means the ingest completed.
     * @public
     */
    parseStatus?: string | undefined;
    /**
     * Lifecycle status of the registry row. Set to "deleting" while an async
     * ontology delete tears down its graph + embeddings (the row stays listed
     * as "Delete in progress" until teardown completes, then is removed).
     * Absent for normal, fully-materialized ontologies.
     * @public
     */
    status?: string | undefined;
    /**
     * Set when an async delete's teardown failed (graph/embedding/proposal hard gate),
     * leaving the row in status "deleting". Lets a client distinguish a stuck
     * delete (re-issue DELETE to retry) from one still in progress. Cleared
     * when a fresh delete starts; absent otherwise.
     * @public
     */
    deleteError?: string | undefined;
    /**
     * Serialization format of the source file (e.g. turtle, rdfxml, jsonld).
     * @public
     */
    format?: string | undefined;
    /**
     * Domain tags used to categorize and filter the ontology.
     * @public
     */
    domainTags?: string[] | undefined;
    /**
     * Number of classes in the ontology.
     * @public
     */
    classCount?: number | undefined;
    /**
     * Number of properties in the ontology.
     * @public
     */
    propertyCount?: number | undefined;
    /**
     * Number of axioms in the ontology.
     * @public
     */
    axiomCount?: number | undefined;
    /**
     * Number of vector embeddings generated for the ontology.
     * @public
     */
    embeddingCount?: number | undefined;
    /**
     * IRI of the named graph holding the ontology's triples.
     * @public
     */
    graphUri?: string | undefined;
    /**
     * Creation timestamp of the registry row.
     * @public
     */
    createdAt?: string | undefined;
    /**
     * Last-updated timestamp of the registry row.
     * @public
     */
    updatedAt?: string | undefined;
}
/**
 * Standard pagination output
 * @public
 */
export interface ListOntologiesOutput {
    /**
     * Opaque token for fetching the next page; absent when there are no more results.
     * @public
     */
    nextToken?: string | undefined;
    /**
     * The ontologies registered in the namespace.
     * @public
     */
    ontologies: OntologyRecord[] | undefined;
}
/**
 * @public
 */
export interface ListOntologyVersionsInput {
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
     * Maximum number of versions to return in one page (default 50).
     * @public
     */
    maxResults?: number | undefined;
}
/**
 * Standard pagination output
 * @public
 */
export interface ListOntologyVersionsOutput {
    /**
     * Opaque token for fetching the next page; absent when there are no more results.
     * @public
     */
    nextToken?: string | undefined;
    /**
     * This page of versions, newest first.
     * @public
     */
    versions: OntologyVersionSummary[] | undefined;
    /**
     * Version the namespace currently serves; absent when nothing is deployed, and while the namespace
     * serves an ontology accepted before it had versions (`servesUnversionedOntology`). On every page.
     * @public
     */
    activeVersion?: number | undefined;
    /**
     * The namespace's most recent deployment. On every page.
     * @public
     */
    latestDeployment?: OntologyDeployment | undefined;
    /**
     * Latest deployment that may have changed what is served. A deployment that failed before its
     * graph swap (`partial` false) left serving untouched and is skipped, so when this one is `partial`
     * the graph, embeddings and VKG files are still out of step even if a later attempt failed:
     * deploy its version again to converge. A running deployment is reported, since it may already
     * have swapped. Absent until a deployment starts, or while every deployment failed before its swap.
     * @public
     */
    servingDeployment?: OntologyDeployment | undefined;
    /**
     * Reset floor: versions at or below it belong to a deleted ontology and cannot be deployed
     * (`DeployOntologyVersion` returns 409). Absent until a domain ontology is deleted. On every page.
     * @public
     */
    resetAfterVersion?: number | undefined;
    /**
     * True when the namespace has no version yet and serves an ontology accepted before it had
     * versions: its next accept, or opening one of its proposals in the Ontology designer, records
     * that ontology as v1. Absent otherwise.
     * @public
     */
    servesUnversionedOntology?: boolean | undefined;
}
/**
 * @public
 */
export interface UploadOntologyInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Identifier of the ontology the file belongs to.
     * @public
     */
    ontologyId: string | undefined;
    /**
     * Raw ontology file contents (Turtle, RDF/XML, or JSON-LD).
     * @public
     */
    body: Uint8Array | undefined;
}
/**
 * @public
 */
export interface UploadOntologyOutput {
    /**
     * Result of the upload operation.
     * @public
     */
    result: __DocumentType | undefined;
}
/**
 * @public
 */
export interface AcceptProposalInput {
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
     * Target ontology ID to merge into. If omitted, uses the proposal's own ontology ID. While the
     * namespace publishes versions of an ontology, an ID other than that ontology's is refused with 409.
     * A target that is a foundational, uploaded or user-created ontology, or the governed metrics
     * graph, is refused with 409 too: deploying the version would replace it.
     * @public
     */
    ontologyId?: string | undefined;
    /**
     * Deploy the published version immediately (default true). When false the version is only published.
     * @public
     */
    deploy?: boolean | undefined;
    /**
     * Required for a proposal open in the Ontology designer: the draft revision the user reviewed. The accept
     * publishes that revision as the whole next version; 409 `DraftConflict` when the draft moved on,
     * 409 `ProposalNotEditable` when another accept changed the proposal first, 409 `RebaseRequired`
     * when a newer version was published after it was built.
     * @public
     */
    expectedRevision?: number | undefined;
}
/**
 * @public
 */
export interface AcceptProposalOutput {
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
export interface CancelProposalInput {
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
}
/**
 * @public
 */
export interface CancelProposalOutput {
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
export interface CompileConstraintsInput {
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
     * Reviewed ConstraintConfig to compile into SHACL. At most 65536 bytes
     * once serialized as JSON; larger configs are rejected with a 400.
     * @public
     */
    constraint_config: __DocumentType | undefined;
    /**
     * Optional custom SHACL Turtle to merge with the compiled shapes.
     * Appended to the CONSTRAINTS artifact (per-value shapes).
     * @public
     */
    custom_turtle?: string | undefined;
    /**
     * Optional custom SHACL-AF Turtle (`sh:sparql` checks and/or `sh:rule`
     * inference rules) appended to the RULES artifact. Parse-validated: a
     * malformed body returns 400 rather than compiling.
     * @public
     */
    custom_rules_turtle?: string | undefined;
}
/**
 * @public
 */
export interface CompileConstraintsOutput {
    /**
     * UUID v4 identifier.
     * @public
     */
    proposalId: string | undefined;
    /**
     * Compiled SHACL shapes in Turtle format (-> constraints_shacl.ttl).
     * @public
     */
    shapes_turtle: string | undefined;
    /**
     * Compiled SHACL-AF rules in Turtle format (-> rules_shacl.ttl).
     * Empty string when the config yields no rule and nothing was pasted.
     * @public
     */
    rules_turtle?: string | undefined;
}
/**
 * @public
 */
export interface CreateRuleInput {
    /**
     * Namespace that will own the Rule.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Human-readable, namespace-unique name.
     * @public
     */
    name: string | undefined;
    /**
     * Whether this is a value rule or a cross-field rule.
     * @public
     */
    kind: RuleKind | undefined;
    /**
     * Ontology class URI the Rule targets.
     * @public
     */
    classUri?: string | undefined;
    /**
     * Ontology property the Rule applies to.
     * @public
     */
    property?: string | undefined;
    /**
     * Human-readable description of what the Rule enforces.
     * @public
     */
    description?: string | undefined;
    /**
     * Opaque per-kind spec (PropertyConstraint JSON or rule spec).
     * @public
     */
    spec?: __DocumentType | undefined;
    /**
     * Raw SHACL Turtle for an advanced hand-authored Rule.
     * @public
     */
    turtle?: string | undefined;
    /**
     * Initial status: ACTIVE (the default) or DISABLED. PENDING_REVIEW is
     * refused: review applies to inferred and imported rules, which this
     * operation does not create.
     * @public
     */
    status?: RuleStatus | undefined;
    /**
     * Optional idempotency token. A retry with the same token + parameters
     * within 24 hours returns the original result instead of duplicating.
     * @public
     */
    clientToken?: string | undefined;
}
/**
 * A single Rule definition. `spec` is the opaque per-kind payload (a
 * PropertyConstraint-shaped JSON for constraints, or a rule spec / Turtle for
 * rules); its shape is owned by the Python ConstraintConfig model, not the wire
 * contract, mirroring how ConstraintConfig rides as a Document elsewhere.
 * @public
 */
export interface Rule {
    /**
     * Stable server-assigned identifier.
     * @public
     */
    ruleId: string | undefined;
    /**
     * Human-readable, namespace-unique name.
     * @public
     */
    name: string | undefined;
    /**
     * Whether this is a value rule or a cross-field rule.
     * @public
     */
    kind: RuleKind | undefined;
    /**
     * Provenance of the Rule (db / inferred / user / imported).
     * @public
     */
    source: RuleSource | undefined;
    /**
     * Review/lifecycle status.
     * @public
     */
    status: RuleStatus | undefined;
    /**
     * Ontology class URI this Rule targets (e.g. a :Claim shape).
     * @public
     */
    classUri?: string | undefined;
    /**
     * Ontology property the Rule applies to (value rules).
     * @public
     */
    property?: string | undefined;
    /**
     * Human-readable description of what the Rule enforces.
     * @public
     */
    description?: string | undefined;
    /**
     * Opaque per-kind spec (PropertyConstraint JSON, or a rule spec). At most
     * 65536 bytes serialized; larger specs are rejected with a 400.
     * @public
     */
    spec?: __DocumentType | undefined;
    /**
     * Raw SHACL Turtle for an advanced hand-authored Rule (optional; merged
     * verbatim into the artifact for this Rule's kind).
     * @public
     */
    turtle?: string | undefined;
    /**
     * ISO-8601 creation timestamp (server-assigned).
     * @public
     */
    createdAt?: string | undefined;
    /**
     * ISO-8601 last-update timestamp (server-assigned).
     * @public
     */
    updatedAt?: string | undefined;
}
/**
 * @public
 */
export interface CreateRuleOutput {
    /**
     * The created Rule.
     * @public
     */
    rule: Rule | undefined;
    /**
     * Non-fatal validation warnings raised during creation.
     * @public
     */
    warnings?: string[] | undefined;
}
/**
 * @public
 */
export interface DeleteRuleInput {
    /**
     * Namespace that owns the Rule.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Identifier of the Rule to delete.
     * @public
     */
    ruleId: string | undefined;
}
/**
 * @public
 */
export interface DeleteRuleOutput {
}
/**
 * @public
 */
export interface DraftRuleInput {
    /**
     * Namespace the draft targets (used for ontology context).
     * @public
     */
    namespaceId: string | undefined;
    /**
     * The plain-language description to turn into a Rule.
     * @public
     */
    description: string | undefined;
    /**
     * Optional target class URI to anchor the generated shape.
     * @public
     */
    classUri?: string | undefined;
    /**
     * Optional target property for a single-property draft.
     * @public
     */
    property?: string | undefined;
}
/**
 * @public
 */
export interface DraftRuleOutput {
    /**
     * The generated SHACL Turtle for the drafted Rule (editable by caller).
     * @public
     */
    turtle?: string | undefined;
    /**
     * Opaque generated spec (PropertyConstraint / rule spec JSON).
     * @public
     */
    spec?: __DocumentType | undefined;
    /**
     * Whether the draft compiled to an enforceable (automatic) Rule.
     * @public
     */
    enforceable?: boolean | undefined;
    /**
     * Bedrock model id that drafted the Rule (echoed for the review trail).
     * @public
     */
    modelId?: string | undefined;
    /**
     * Non-fatal warnings (e.g. advisory-only / needs target class).
     * @public
     */
    warnings?: string[] | undefined;
}
/**
 * @public
 */
export interface DryRunRulesInput {
    /**
     * Namespace whose data to validate the Rule(s) against.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Optional single Rule to dry-run. When omitted, all PENDING_REVIEW
     * Rules in the namespace are validated (batch).
     * @public
     */
    ruleId?: string | undefined;
    /**
     * Optional cap on the data sample size (rows/instances) to validate
     * against. Defaults to the server's query-time sample cap so the
     * preview matches production validation behavior.
     * @public
     */
    sampleLimit?: number | undefined;
    /**
     * Optional idempotency token for safe retries.
     * @public
     */
    clientToken?: string | undefined;
}
/**
 * @public
 */
export interface DryRunRulesOutput {
    /**
     * Handle of the started dry-run job.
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
export interface GetDryRunRulesJobInput {
    /**
     * Namespace the dry-run job belongs to.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Handle of the dry-run job to poll.
     * @public
     */
    jobId: string | undefined;
}
/**
 * One example offending instance/row found when a Rule is validated against a
 * sample of data (a "dry-run"). Mirrors the serve-side ConformanceWarning so the
 * authoring preview renders the same focus-node detail the Playground shows.
 * @public
 */
export interface DryRunViolationExample {
    /**
     * The offending focus node (instance IRI) or, for structured data, the row
     * identity/index that failed the shape.
     * @public
     */
    focusNode: string | undefined;
    /**
     * SHACL shape URI that flagged the violation.
     * @public
     */
    shapeUri?: string | undefined;
    /**
     * Human-readable SHACL result message.
     * @public
     */
    message?: string | undefined;
}
/**
 * Terminal outcome for ONE Rule in a dry-run job. `status` is the explicit
 * four-state result the UI renders (never a bare pass/fail):
 *   conforms       — no violations in the sampled data (sampleSize rows/instances)
 *   violations     — violationCount offenders found (examples carries up to K)
 *   not_evaluable  — nothing to validate against (empty KG / no mapping / 0 rows)
 *   error          — the dry-run itself could not run (soft; Rule unchanged)
 * @public
 */
export interface DryRunRuleResult {
    /**
     * Rule this result belongs to.
     * @public
     */
    ruleId: string | undefined;
    /**
     * One of: conforms | violations | not_evaluable | error.
     * @public
     */
    status: string | undefined;
    /**
     * Number of violations found in the sample (present when status=violations).
     * @public
     */
    violationCount?: number | undefined;
    /**
     * Size of the data sample validated against (rows/instances). Always shown
     * with a conforms/violations result so the UI never implies full-population
     * proof ("no violations in a sample of N").
     * @public
     */
    sampleSize?: number | undefined;
    /**
     * Up to K example offenders (present when status=violations).
     * @public
     */
    examples?: DryRunViolationExample[] | undefined;
    /**
     * Why a result is not_evaluable or error (e.g. "no data for this type",
     * "no published mapping", soft validator error). Human-readable.
     * @public
     */
    reason?: string | undefined;
}
/**
 * @public
 */
export interface GetDryRunRulesJobOutput {
    /**
     * Handle of the dry-run job.
     * @public
     */
    jobId: string | undefined;
    /**
     * Job status (pending | running | completed | failed). `completed` means
     * the job finished; per-Rule success/failure lives in `results`.
     * @public
     */
    status: string | undefined;
    /**
     * Error message if the JOB itself failed (distinct from a per-Rule
     * `error` result, which is a soft outcome inside a completed job).
     * @public
     */
    error?: string | undefined;
    /**
     * Per-Rule dry-run outcomes (once completed).
     * @public
     */
    results?: DryRunRuleResult[] | undefined;
    /**
     * Non-fatal advisories about the job as a whole (e.g. no PENDING_REVIEW
     * Rules to validate). Present once completed.
     * @public
     */
    warnings?: string[] | undefined;
}
/**
 * @public
 */
export interface GetInductionJobInput {
    /**
     * UUID v4 identifier.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * UUID v4 identifier.
     * @public
     */
    jobId: string | undefined;
    /**
     * Omitted (default) returns a slim poll shape with `report.matches`
     * emptied so the response stays under the API-proxy Lambda's 6MB
     * response cap at scale (avoids 413 RequestEntityTooLarge). `report`
     * or `full` returns the full report including every concept match,
     * which may exceed that cap on large inductions. See #807.
     * @public
     */
    include?: IncludeMode | undefined;
}
/**
 * Outcome of a document-to-table bridge run, on a completed bridge job.
 * Name lists are capped; counts are not. Additional diagnostic counters
 * may appear.
 * @public
 */
export interface BridgeReport {
    /**
     * Ontology the bridge ran on.
     * @public
     */
    ontologyId?: string | undefined;
    /**
     * Whether this was a dry run (no proposal created).
     * @public
     */
    dryRun?: boolean | undefined;
    /**
     * The pending proposal holding the planned changes (absent on a dry run
     * or when nothing would change). Accept it to write them.
     * @public
     */
    proposalId?: string | undefined;
    /**
     * Table classes considered.
     * @public
     */
    tablesConsidered?: number | undefined;
    /**
     * Tables that had any document evidence and were sent to the LLM.
     * @public
     */
    tablesWithEvidence?: number | undefined;
    /**
     * Tables with no document evidence (left unchanged).
     * @public
     */
    tablesWithoutEvidence?: string[] | undefined;
    /**
     * Definitions proposed for tables.
     * @public
     */
    tableDefinitions?: number | undefined;
    /**
     * Definitions proposed for columns.
     * @public
     */
    columnDefinitions?: number | undefined;
    /**
     * Definitions that replaced a placeholder description (the old text is
     * kept in the description history).
     * @public
     */
    replacedBoilerplate?: number | undefined;
    /**
     * Replacements decided by the word-based placeholder check.
     * @public
     */
    replacedByRule?: number | undefined;
    /**
     * Replacements decided only by the model judging the existing description
     * a placeholder: the ones to review before accepting.
     * @public
     */
    replacedByModel?: number | undefined;
    /**
     * Tables and columns whose description the model alone judged a
     * placeholder (capped).
     * @public
     */
    replacedByModelSubjects?: string[] | undefined;
    /**
     * Definitions appended after an informative existing description.
     * @public
     */
    appendedToExisting?: number | undefined;
    /**
     * `skos:closeMatch` / `skos:relatedMatch` links from tables to document classes.
     * @public
     */
    tableLinks?: number | undefined;
    /**
     * `skos:closeMatch` / `skos:relatedMatch` links from columns to document classes.
     * @public
     */
    columnLinks?: number | undefined;
    /**
     * Names of the tables given a definition (capped).
     * @public
     */
    definedTables?: string[] | undefined;
    /**
     * Names of the columns given a definition (capped).
     * @public
     */
    definedColumns?: string[] | undefined;
    /**
     * The links proposed, one per entry as "<table or table.column>
     * <closeMatch|relatedMatch> <document class label>" (capped).
     * @public
     */
    links?: string[] | undefined;
    /**
     * Definition LLM calls made.
     * @public
     */
    llmCalls?: number | undefined;
    /**
     * Definition LLM calls that failed after retries.
     * @public
     */
    llmFailures?: number | undefined;
    /**
     * First LLM error seen, if any.
     * @public
     */
    firstLlmError?: string | undefined;
    /**
     * Tables whose definition calls all failed.
     * @public
     */
    failedTables?: string[] | undefined;
    /**
     * Run notes (missing evidence sources, search failures).
     * @public
     */
    notes?: string[] | undefined;
    /**
     * Wall-clock run time in seconds.
     * @public
     */
    elapsedSeconds?: number | undefined;
}
/**
 * A table that could not be processed during induction.
 * @public
 */
export interface DroppedTable {
    /**
     * Name of the table that was dropped.
     * @public
     */
    tableName: string | undefined;
    /**
     * Short failure category, e.g. "gen_llm_empty" or "parse_failed".
     * @public
     */
    reason: string | undefined;
}
/**
 * A single concept match result.
 * @public
 */
export interface ConceptMatch {
    /**
     * Source table the match originates from.
     * @public
     */
    sourceTable: string | undefined;
    /**
     * Stable data-source-qualified identity for the source table. New
     * structured inductions populate this so same-named tables remain
     * distinguishable; absent on legacy and unstructured matches.
     * @public
     */
    sourceTableIdentity?: string | undefined;
    /**
     * Source column the match originates from.
     * @public
     */
    sourceColumn: string | undefined;
    /**
     * Matched class URI (null if novel).
     * @public
     */
    matchedClassUri?: string | undefined;
    /**
     * Ontology ID containing the matched class.
     * @public
     */
    matchedOntologyId?: string | undefined;
    /**
     * Similarity score (0.0 to 1.0).
     * @public
     */
    similarity?: number | undefined;
    /**
     * Concept match type.
     * @public
     */
    matchType: MatchType | undefined;
}
/**
 * Report generated after a successful induction run.
 * @public
 */
export interface InductionReport {
    /**
     * Number of tables processed during induction.
     * @public
     */
    tablesProcessed: number | undefined;
    /**
     * Number of columns processed during induction.
     * @public
     */
    columnsProcessed: number | undefined;
    /**
     * Number of novel classes created (not grounded to existing concepts).
     * @public
     */
    novelClassesCreated: number | undefined;
    /**
     * Concept match results produced by induction.
     * @public
     */
    matches: ConceptMatch[] | undefined;
    /**
     * Ontology IDs used for grounding.
     * @public
     */
    groundingOntologiesUsed?: string[] | undefined;
    /**
     * Proposal ID generated by this induction.
     * @public
     */
    inducedOntologyId?: string | undefined;
    /**
     * Tables excluded from the induced ontology because they could not be
     * processed (e.g. the generation LLM returned nothing, or its output
     * failed to parse). Empty for strategies that never drop tables.
     * @public
     */
    droppedTables?: DroppedTable[] | undefined;
}
/**
 * @public
 */
export interface GetInductionJobOutput {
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
     * Induction report (populated when status is COMPLETED).
     * @public
     */
    report?: InductionReport | undefined;
    /**
     * Origin of this run; `BRIDGE` for a `bridge_to_tables` job. Items
     * lacking it are STRUCTURED.
     * @public
     */
    sourceType?: InductionSourceType | undefined;
    /**
     * Current step of a running bridge job, as short free text
     * (e.g. "writing definitions for 12 tables").
     * @public
     */
    progress?: string | undefined;
    /**
     * Bridge outcome (populated when a `bridge_to_tables` job is COMPLETED).
     * @public
     */
    bridgeReport?: BridgeReport | undefined;
    /**
     * Error message (populated when status is FAILED).
     * @public
     */
    error?: string | undefined;
}
/**
 * @public
 */
export interface GetInferConstraintsJobInput {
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
     * UUID v4 identifier.
     * @public
     */
    jobId: string | undefined;
}
/**
 * @public
 */
export interface GetInferConstraintsJobOutput {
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
     * Job status (pending | running | completed | failed).
     * @public
     */
    status: string | undefined;
    /**
     * Error message if status is failed.
     * @public
     */
    error?: string | undefined;
    /**
     * Inferred ConstraintConfig (present once status is completed).
     * @public
     */
    inferred_constraints?: __DocumentType | undefined;
}
/**
 * @public
 */
export interface GetInferRulesJobInput {
    /**
     * Namespace the inference job belongs to.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Handle of the inference job to poll.
     * @public
     */
    jobId: string | undefined;
}
/**
 * @public
 */
export interface GetInferRulesJobOutput {
    /**
     * Handle of the inference job.
     * @public
     */
    jobId: string | undefined;
    /**
     * Job status: IN_PROGRESS | COMPLETED | FAILED. Aligned with the
     * Metrics import job status vocabulary so the async UX matches.
     * @public
     */
    status: string | undefined;
    /**
     * Error message if status is FAILED.
     * @public
     */
    error?: string | undefined;
    /**
     * Structured error list if status is FAILED (parity with the Metrics
     * import job; the UI renders the first few).
     * @public
     */
    errors?: string[] | undefined;
    /**
     * Number of Rules written to the store as PENDING_REVIEW (once completed).
     * @public
     */
    inferredCount?: number | undefined;
    /**
     * Candidate rules processed so far (metric-aligned progress counter).
     * Infer is a single opaque pass today, so this jumps to the candidate
     * count on completion; forward-compatible with chunked progress.
     * @public
     */
    processed?: number | undefined;
    /**
     * Total candidate rules to process (metric-aligned progress counter).
     * Pairs with `processed` for a "\{processed\}/\{total\}" progress readout.
     * @public
     */
    total?: number | undefined;
    /**
     * Non-fatal advisories raised during inference — e.g. nothing could be
     * inferred from the schema, or properties that were skipped. Parity
     * with the import job so a zero/partial result explains itself.
     * @public
     */
    warnings?: string[] | undefined;
}
/**
 * @public
 */
export interface GetProposalInput {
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
}
/**
 * Metadata about a proposal.
 * @public
 */
export interface ProposalMetadata {
    /**
     * Data source IDs this proposal was induced from.
     * @public
     */
    datasourceIds?: string[] | undefined;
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
 * @public
 */
export interface GetProposalOutput {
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
     * OWL ontology in Turtle format. Omitted for large proposals that are
     * served out-of-band via `ontologyUrl` (a presigned S3 GET URL).
     * @public
     */
    ontologyTurtle?: string | undefined;
    /**
     * R2RML mappings in Turtle format. Omitted when served via `r2rmlUrl`.
     * @public
     */
    r2rmlTurtle?: string | undefined;
    /**
     * Presigned S3 GET URL for the OWL ontology Turtle when it is served
     * out-of-band (proposals exceeding the API payload cap). Null when
     * `ontologyTurtle` is inlined.
     * @public
     */
    ontologyUrl?: string | undefined;
    /**
     * Presigned S3 GET URL for the R2RML Turtle when served out-of-band.
     * @public
     */
    r2rmlUrl?: string | undefined;
    /**
     * Presigned S3 GET URL for the grounding-match list (`matches.json`)
     * when it is served out-of-band. Null when the match list is small
     * enough to be returned inline.
     * @public
     */
    matchesUrl?: string | undefined;
    /**
     * Presigned S3 GET URL for the SHACL constraint config
     * (`constraints.ttl`) when it is served out-of-band. Null when no
     * constraints artifact exists, in which case any small inline
     * `constraintConfig` in `metadata` is returned instead.
     * @public
     */
    constraintsUrl?: string | undefined;
    /**
     * Proposal metadata (tables processed, classes created, etc.).
     * @public
     */
    metadata?: ProposalMetadata | undefined;
    /**
     * Error message from the most recent failed accept attempt.
     * Populated when an ``accepting`` → ``pending`` rollback occurred;
     * cleared on the next ``AcceptProposal`` call.
     * @public
     */
    acceptError?: string | undefined;
    /**
     * Version this proposal's accept published; absent until the accept succeeds.
     * @public
     */
    publishedVersion?: number | undefined;
    /**
     * Why the automatic deployment after accept did not start (`reason`, optional `metrics`,
     * `metricsHidden` or `error`); absent when it started or was not requested.
     * @public
     */
    autoDeployHeld?: __DocumentType | undefined;
    /**
     * Identifier of the deployment started automatically after accept; absent when none was started.
     * @public
     */
    autoDeployId?: string | undefined;
    /**
     * Status of the deployment `autoDeployId` names, read from that deployment on each call. It
     * becomes `DEPLOYED` once the knowledge graph, the search embeddings and `ListOntologies` have
     * the published version and the VKG reload has been requested; the VKG loads the version's
     * mappings a few minutes later, or not at all when the reload fails. It stays `DEPLOYED` after a
     * later deployment or rollback replaces the version.
     * Absent when no deployment was started automatically or its deployment record no longer exists.
     * @public
     */
    autoDeployStatus?: OntologyDeploymentStatus | undefined;
    /**
     * Progress of the latest accept (`step`, `state`, and `code` for a failure that has one, such as
     * `RebaseRequired`); absent until an accept runs.
     * @public
     */
    acceptProgress?: __DocumentType | undefined;
    /**
     * Ontology designer draft state (`base_version`, `revision`, `ontology_id`, `style`, `applied`, `redo`,
     * `counts`, `opened_at`, `opened_by`, `updated_at`, `updated_by`); absent until the proposal is
     * opened in the Ontology designer, after which its Turtle edits go through the designer only.
     * @public
     */
    studio?: __DocumentType | undefined;
}
/**
 * @public
 */
export interface GetProposalUploadUrlsInput {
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
}
/**
 * @public
 */
export interface GetProposalUploadUrlsOutput {
    /**
     * Revision containing both create-only upload targets. Pass this value
     * to UpdateProposal as uploadRevisionId only after every requested PUT
     * succeeds.
     * @public
     */
    revisionId: string | undefined;
    /**
     * Create-only S3 PUT URL for the revised OWL ontology Turtle. Send
     * `If-None-Match: *`; after 409, 412, or an ambiguous outcome, request
     * a fresh revision rather than reusing this URL.
     * @public
     */
    ontologyPutUrl: string | undefined;
    /**
     * Create-only S3 PUT URL for the revised R2RML Turtle. Send
     * `If-None-Match: *`; after 409, 412, or an ambiguous outcome, request
     * a fresh revision rather than reusing this URL.
     * @public
     */
    r2rmlPutUrl: string | undefined;
}
/**
 * @public
 */
export interface GetProposalValidationJobInput {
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
     * UUID v4 identifier.
     * @public
     */
    jobId: string | undefined;
}
/**
 * One validation finding (e.g. a HermiT inconsistency, OoPS pitfall).
 * @public
 */
export interface ProposalValidationFinding {
    /**
     * Name of the validator that produced this finding.
     * @public
     */
    validator: string | undefined;
    /**
     * Validation tier identifier — selects which validators to run.
     * @public
     */
    tier: ProposalValidationTier | undefined;
    /**
     * Severity of a single validation finding.
     * @public
     */
    severity: ProposalValidationSeverity | undefined;
    /**
     * Machine-readable code identifying the finding.
     * @public
     */
    code: string | undefined;
    /**
     * Human-readable description of the finding.
     * @public
     */
    message: string | undefined;
    /**
     * Subject IRI the finding refers to (a class/property URI).
     * @public
     */
    subject?: string | undefined;
    /**
     * Structured, finding-specific payload. For MALFORMED_DATATYPE_TOKENS this
     * carries `offenders` (a list of `\{subject, predicate, found, canonical\}`),
     * `count`, and `element_count` so the UI can preview the proposed repair.
     * @public
     */
    details?: __DocumentType | undefined;
}
/**
 * Aggregated validation report.
 * @public
 */
export interface ProposalValidationReport {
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
     * Whether the proposal passed validation (no error findings).
     * @public
     */
    passed: boolean | undefined;
    /**
     * All findings produced across the validation tiers.
     * @public
     */
    findings: ProposalValidationFinding[] | undefined;
    /**
     * Validation tiers that were run.
     * @public
     */
    tiersRun: ProposalValidationTier[] | undefined;
    /**
     * Timestamp when the validation report was created.
     * @public
     */
    createdAt: string | undefined;
}
/**
 * @public
 */
export interface GetProposalValidationJobOutput {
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
    /**
     * Error message if status is FAILED.
     * @public
     */
    error?: string | undefined;
    /**
     * Validation report (present once status is COMPLETED).
     * @public
     */
    report?: ProposalValidationReport | undefined;
}
/**
 * @public
 */
export interface GetRuleInput {
    /**
     * Namespace that owns the Rule.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Identifier of the Rule to retrieve.
     * @public
     */
    ruleId: string | undefined;
}
/**
 * @public
 */
export interface GetRuleOutput {
    /**
     * The requested Rule.
     * @public
     */
    rule: Rule | undefined;
}
/**
 * @public
 */
export interface GetRuleImportJobInput {
    /**
     * Namespace the import job belongs to.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Handle of the import job to poll.
     * @public
     */
    jobId: string | undefined;
}
/**
 * @public
 */
export interface GetRuleImportJobOutput {
    /**
     * Handle of the import job.
     * @public
     */
    jobId: string | undefined;
    /**
     * Job status: IN_PROGRESS | COMPLETED | FAILED. Aligned with the
     * Metrics import job status vocabulary so the async UX matches.
     * @public
     */
    status: string | undefined;
    /**
     * Error message if status is FAILED.
     * @public
     */
    error?: string | undefined;
    /**
     * Structured error list if status is FAILED (parity with the Metrics
     * import job; the UI renders the first few).
     * @public
     */
    errors?: string[] | undefined;
    /**
     * Number of Rules generated as PENDING_REVIEW (once completed).
     * @public
     */
    importedCount?: number | undefined;
    /**
     * Rules processed so far (metric-aligned progress counter). Import is
     * a single opaque extraction pass today, so this jumps to the extracted
     * count on completion; forward-compatible with chunked progress.
     * @public
     */
    processed?: number | undefined;
    /**
     * Total rules to process (metric-aligned progress counter). Pairs with
     * `processed` for a "\{processed\}/\{total\}" progress readout.
     * @public
     */
    total?: number | undefined;
    /**
     * Count of incoming rules skipped because an identical rule already
     * existed (no change). Surfaced so an import that imported fewer than
     * submitted explains why. Present once completed.
     * @public
     */
    skippedUnchanged?: number | undefined;
    /**
     * Count of incoming rules that differed from an existing rule and
     * were added as new PENDING_REVIEW entries rather than silently
     * overwriting. Present once completed.
     * @public
     */
    changed?: number | undefined;
    /**
     * Non-fatal advisories raised during import (e.g. rows skipped, nothing
     * extracted from a document). Present once completed.
     * @public
     */
    warnings?: string[] | undefined;
}
/**
 * @public
 */
export interface GetRuleTurtleInput {
    /**
     * Namespace that owns the Rule.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Identifier of the Rule to compile.
     * @public
     */
    ruleId: string | undefined;
}
/**
 * @public
 */
export interface GetRuleTurtleOutput {
    /**
     * The compiled (or stored) SHACL Turtle for this Rule.
     * @public
     */
    turtle: string | undefined;
}
/**
 * @public
 */
export interface GetRuleUploadUrlInput {
    /**
     * Namespace the import targets.
     * @public
     */
    namespaceId: string | undefined;
    /**
     * Original filename (used to derive the S3 key + content type).
     * @public
     */
    filename: string | undefined;
}
/**
 * @public
 */
export interface GetRuleUploadUrlOutput {
    /**
     * Presigned PUT URL to upload the source file to.
     * @public
     */
    uploadUrl: string | undefined;
    /**
     * S3 key to pass back to ImportRules after a successful upload.
     * @public
     */
    s3Key: string | undefined;
}
