/**
 * @public
 * @enum
 */
export declare const PrincipalType: {
    /**
     * A non-human agent identity (e.g. a service or automation).
     */
    readonly AGENT: "Agent";
    /**
     * A group of users; the grant applies to all members.
     */
    readonly GROUP: "Group";
    /**
     * An individual user identity.
     */
    readonly USER: "User";
};
/**
 * @public
 */
export type PrincipalType = (typeof PrincipalType)[keyof typeof PrincipalType];
/**
 * @public
 * @enum
 */
export declare const StudioConflictCode: {
    /**
     * The change set was already applied or discarded: `status` says which.
     */
    readonly CHANGE_SET_NOT_PENDING: "ChangeSetNotPending";
    /**
     * The draft changed after the assistant proposed the change set, and it no longer applies:
     * `opIndex` is the op that fails and `revision` the revision it was tried on. The change set is
     * now `stale`.
     */
    readonly CHANGE_SET_STALE: "ChangeSetStale";
    /**
     * The conversation holds 300 messages, the most it can.
     */
    readonly CONVERSATION_FULL: "ConversationFull";
    /**
     * The request named another revision than the current one: `revision` is the current one. A
     * write that already landed and is sent again gets this too, and `revision` shows it landed.
     * Reload the draft and retry against `revision`.
     */
    readonly DRAFT_CONFLICT: "DraftConflict";
    /**
     * The change does not apply to the draft, or names an op id the draft does not have: `opIndex`
     * is the position of the op that fails, when one does.
     */
    readonly INVALID_CHANGE: "InvalidChange";
    /**
     * The draft is already built on the newest version.
     */
    readonly NOTHING_TO_REBASE: "NothingToRebase";
    /**
     * No undone change set is left to redo.
     */
    readonly NOTHING_TO_REDO: "NothingToRedo";
    /**
     * No change set is in effect to undo.
     */
    readonly NOTHING_TO_UNDO: "NothingToUndo";
    /**
     * The proposal is not in review (`pending`, `updated` or `accept_failed`), so its draft cannot
     * change, or be opened when there is none yet: `status` is the proposal's status.
     */
    readonly PROPOSAL_NOT_EDITABLE: "ProposalNotEditable";
    /**
     * Some ops do not replay on the newest version: `failures` lists them and `revision` is the
     * unchanged revision. Rebase again with their `opId`s in `skipOps`.
     */
    readonly REBASE_FAILED: "RebaseFailed";
    /**
     * A newer version was published after the draft was built: `baseVersion` is the version it was
     * built on and `headVersion` the newest one, each null when there is none. Rebase, then accept
     * again.
     */
    readonly REBASE_REQUIRED: "RebaseRequired";
    /**
     * Another refusal, which `message` describes: the namespace publishes another ontology, the
     * proposal has no ontology or cannot be merged onto the newest version, it was edited during
     * each of three builds of the draft, or a new revision could not be claimed.
     */
    readonly STUDIO_CONFLICT: "StudioConflict";
    /**
     * The proposal is open in the Ontology designer, so its Turtle cannot be edited directly: edit it
     * in the designer.
     */
    readonly STUDIO_DRAFT_OPEN: "StudioDraftOpen";
    /**
     * The namespace holds 200 competency questions, the most it can.
     */
    readonly TOO_MANY_QUESTIONS: "TooManyQuestions";
    /**
     * Another turn of the assistant is still running: `turnId` names it when it is known. Poll its
     * events.
     */
    readonly TURN_IN_PROGRESS: "TurnInProgress";
};
/**
 * @public
 */
export type StudioConflictCode = (typeof StudioConflictCode)[keyof typeof StudioConflictCode];
/**
 * @public
 * @enum
 */
export declare const StudioChangeSetStatus: {
    /**
     * Applied as a revision (all of its ops or some).
     */
    readonly APPLIED: "applied";
    /**
     * Discarded by the user.
     */
    readonly DISCARDED: "discarded";
    /**
     * Waiting for the user.
     */
    readonly PENDING: "pending";
};
/**
 * @public
 */
export type StudioChangeSetStatus = (typeof StudioChangeSetStatus)[keyof typeof StudioChangeSetStatus];
/**
 * @public
 * @enum
 */
export declare const StudioRenameKind: {
    /**
     * It was merged into another class (`merge_classes`).
     */
    readonly MERGED: "merged";
    /**
     * Its IRI was changed (`change_iri`).
     */
    readonly RENAMED: "renamed";
};
/**
 * @public
 */
export type StudioRenameKind = (typeof StudioRenameKind)[keyof typeof StudioRenameKind];
/**
 * @public
 * @enum
 */
export declare const StudioFindingSeverity: {
    /**
     * The draft is wrong: a dangling domain or range, a subclass cycle, a class as a datatype range.
     */
    readonly ERROR: "error";
    /**
     * Worth a look: a class with no relationship, parent or attribute.
     */
    readonly INFO: "info";
    /**
     * Likely a mistake: a missing or duplicate label, or a domain or range outside the draft's IRI space.
     */
    readonly WARNING: "warning";
};
/**
 * @public
 */
export type StudioFindingSeverity = (typeof StudioFindingSeverity)[keyof typeof StudioFindingSeverity];
/**
 * @public
 * @enum
 */
export declare const StudioEdgeKind: {
    /**
     * An object property from its domain class to its range class.
     */
    readonly OBJECT_PROPERTY: "objectProperty";
    /**
     * Child `rdfs:subClassOf` parent.
     */
    readonly SUBCLASS_OF: "subClassOf";
};
/**
 * @public
 */
export type StudioEdgeKind = (typeof StudioEdgeKind)[keyof typeof StudioEdgeKind];
/**
 * @public
 * @enum
 */
export declare const StudioGraphMode: {
    /**
     * One class and its neighbours up to two hops (always above 150 classes).
     */
    readonly FOCUS: "focus";
    /**
     * Every class of the draft.
     */
    readonly FULL: "full";
};
/**
 * @public
 */
export type StudioGraphMode = (typeof StudioGraphMode)[keyof typeof StudioGraphMode];
/**
 * @public
 * @enum
 */
export declare const StudioTermKind: {
    /**
     * An `owl:Class`.
     */
    readonly CLASS: "class";
    /**
     * An `owl:DatatypeProperty` (an attribute with an XSD range).
     */
    readonly DATATYPE_PROPERTY: "datatypeProperty";
    /**
     * An `owl:ObjectProperty` (a relationship between classes).
     */
    readonly OBJECT_PROPERTY: "objectProperty";
};
/**
 * @public
 */
export type StudioTermKind = (typeof StudioTermKind)[keyof typeof StudioTermKind];
/**
 * @public
 * @enum
 */
export declare const StudioMatchKind: {
    /**
     * `skos:closeMatch`.
     */
    readonly CLOSE: "close";
    /**
     * `skos:exactMatch`.
     */
    readonly EXACT: "exact";
};
/**
 * @public
 */
export type StudioMatchKind = (typeof StudioMatchKind)[keyof typeof StudioMatchKind];
/**
 * @public
 * @enum
 */
export declare const StudioQueryLanguage: {
    /**
     * openCypher, read clauses only.
     */
    readonly CYPHER: "cypher";
    /**
     * SPARQL 1.1: `SELECT`, `ASK`, `CONSTRUCT` or `DESCRIBE`.
     */
    readonly SPARQL: "sparql";
};
/**
 * @public
 */
export type StudioQueryLanguage = (typeof StudioQueryLanguage)[keyof typeof StudioQueryLanguage];
/**
 * @public
 * @enum
 */
export declare const StudioQueryTarget: {
    /**
     * The draft's current revision (SPARQL).
     */
    readonly DRAFT: "draft";
    /**
     * The documents' lexical graph (Cypher).
     */
    readonly LEXICAL: "lexical";
};
/**
 * @public
 */
export type StudioQueryTarget = (typeof StudioQueryTarget)[keyof typeof StudioQueryTarget];
/**
 * @public
 * @enum
 */
export declare const StudioChatEventType: {
    /**
     * The assistant's answer (`text`).
     */
    readonly ANSWER: "answer";
    /**
     * A change set the assistant proposed (`changeSetId`, `opSummaries`).
     */
    readonly CHANGE_SET: "change_set";
    /**
     * A query the assistant ran (`language`, `target`, `query`, `rowCount`); the chat offers to open it in the query console.
     */
    readonly QUERY: "query";
    /**
     * Competency questions the assistant suggested (`questions`); the chat offers to add each to the namespace's questions.
     */
    readonly QUESTION_SUGGESTIONS: "question_suggestions";
    /**
     * What the assistant said while it called tools (`text`).
     */
    readonly THINKING: "thinking";
    /**
     * A tool call (`tool`, `input`).
     */
    readonly TOOL_CALL: "tool_call";
    /**
     * A tool's result (`tool`, `status`, `summary`).
     */
    readonly TOOL_RESULT: "tool_result";
    /**
     * The end of the turn (`status`, `message`, `messageCode`).
     */
    readonly TURN_ENDED: "turn_ended";
    /**
     * The user's message (`text`, `author`, `selection`).
     */
    readonly USER_MESSAGE: "user_message";
};
/**
 * @public
 */
export type StudioChatEventType = (typeof StudioChatEventType)[keyof typeof StudioChatEventType];
/**
 * @public
 * @enum
 */
export declare const StudioTurnStatus: {
    /**
     * The assistant answered.
     */
    readonly COMPLETED: "completed";
    /**
     * The turn stopped on an error, or its worker died.
     */
    readonly FAILED: "failed";
    /**
     * The turn ended early: it reached its tool or time budget and answered with what it had, or the
     * content filter blocked the message (in a check, the competency question) and the assistant did
     * not answer. The `messageCode` of its `turn_ended` event says which.
     */
    readonly LIMITED: "limited";
    /**
     * The assistant is still working; poll the events.
     */
    readonly RUNNING: "running";
};
/**
 * @public
 */
export type StudioTurnStatus = (typeof StudioTurnStatus)[keyof typeof StudioTurnStatus];
/**
 * @public
 * @enum
 */
export declare const StudioChangeKind: {
    /**
     * A change set was applied.
     */
    readonly APPLY: "apply";
    /**
     * The draft was opened (revision 0, or the first free number).
     */
    readonly OPEN: "open";
    /**
     * The draft was rebuilt on a newer version and its user ops replayed.
     */
    readonly REBASE: "rebase";
    /**
     * An undone change set was applied again.
     */
    readonly REDO: "redo";
    /**
     * The newest change set in effect was undone.
     */
    readonly UNDO: "undo";
};
/**
 * @public
 */
export type StudioChangeKind = (typeof StudioChangeKind)[keyof typeof StudioChangeKind];
/**
 * @public
 * @enum
 */
export declare const StudioChangeSource: {
    /**
     * A change set the assistant proposed and the user applied.
     */
    readonly AGENT: "agent";
    /**
     * A direct edit, an undo, a redo or a rebase.
     */
    readonly USER: "user";
};
/**
 * @public
 */
export type StudioChangeSource = (typeof StudioChangeSource)[keyof typeof StudioChangeSource];
/**
 * @public
 * @enum
 */
export declare const StudioQueryCellType: {
    /**
     * A blank node.
     */
    readonly BNODE: "bnode";
    /**
     * A literal, with its `datatype` or `lang`.
     */
    readonly LITERAL: "literal";
    /**
     * An IRI.
     */
    readonly URI: "uri";
    /**
     * A Cypher value that is not a string, as JSON.
     */
    readonly VALUE: "value";
};
/**
 * @public
 */
export type StudioQueryCellType = (typeof StudioQueryCellType)[keyof typeof StudioQueryCellType];
/**
 * @public
 * @enum
 */
export declare const StudioQuestionStatus: {
    /**
     * The draft answers it: the query returns rows.
     */
    readonly ANSWERABLE: "answerable";
    /**
     * The schema can express it, but no data answers it yet.
     */
    readonly EXPRESSIBLE: "expressible";
    /**
     * Classes or relationships it needs are missing.
     */
    readonly NOT_EXPRESSIBLE: "not_expressible";
};
/**
 * @public
 */
export type StudioQuestionStatus = (typeof StudioQuestionStatus)[keyof typeof StudioQuestionStatus];
/**
 * @public
 * @enum
 */
export declare const StudioPreviewMark: {
    /**
     * The change set adds it.
     */
    readonly ADDED: "added";
    /**
     * The change set changes it (for a class: its own facts or one of its attributes).
     */
    readonly CHANGED: "changed";
    /**
     * The change set removes it.
     */
    readonly REMOVED: "removed";
};
/**
 * @public
 */
export type StudioPreviewMark = (typeof StudioPreviewMark)[keyof typeof StudioPreviewMark];
/**
 * @public
 * @enum
 */
export declare const MetricView: {
    /**
     * v0.3.11: the `MetricDefinition` shape only, raw SQL metrics only. A metric of any other kind is not found, and a delete
     * leaves it.
     */
    readonly METRICS: "metrics";
    /**
     * Accepted as `models`.
     */
    readonly MODEL: "model";
    /**
     * Every kind of metric, as `Metric` only.
     */
    readonly MODELS: "models";
};
/**
 * @public
 */
export type MetricView = (typeof MetricView)[keyof typeof MetricView];
/**
 * @public
 * @enum
 */
export declare const EvaluateFilterOp: {
    /**
     * Equal.
     */
    readonly EQ: "eq";
    /**
     * Greater than.
     */
    readonly GT: "gt";
    /**
     * Greater than or equal.
     */
    readonly GTE: "gte";
    /**
     * Less than.
     */
    readonly LT: "lt";
    /**
     * Less than or equal.
     */
    readonly LTE: "lte";
    /**
     * Not equal.
     */
    readonly NE: "ne";
};
/**
 * @public
 */
export type EvaluateFilterOp = (typeof EvaluateFilterOp)[keyof typeof EvaluateFilterOp];
/**
 * @public
 * @enum
 */
export declare const EvaluateFilterOperator: {
    /**
     * Equal to any of the values.
     */
    readonly EQUALS: "equals";
    /**
     * Greater than the one value.
     */
    readonly GT: "gt";
    /**
     * Greater than or equal to the one value.
     */
    readonly GTE: "gte";
    /**
     * Less than the one value.
     */
    readonly LT: "lt";
    /**
     * Less than or equal to the one value.
     */
    readonly LTE: "lte";
    /**
     * Equal to none of the values.
     */
    readonly NOT_EQUALS: "notEquals";
};
/**
 * @public
 */
export type EvaluateFilterOperator = (typeof EvaluateFilterOperator)[keyof typeof EvaluateFilterOperator];
/**
 * @public
 * @enum
 */
export declare const TimeGrain: {
    /**
     * Daily granularity.
     */
    readonly DAY: "DAY";
    /**
     * Monthly granularity.
     */
    readonly MONTH: "MONTH";
    /**
     * Quarterly granularity.
     */
    readonly QUARTER: "QUARTER";
    /**
     * Weekly granularity.
     */
    readonly WEEK: "WEEK";
    /**
     * Yearly granularity.
     */
    readonly YEAR: "YEAR";
};
/**
 * @public
 */
export type TimeGrain = (typeof TimeGrain)[keyof typeof TimeGrain];
/**
 * @public
 * @enum
 */
export declare const EvaluateRead: {
    /**
     * Count the selected members.
     */
    readonly COUNT: "count";
    /**
     * List the selected members.
     */
    readonly MEMBERS: "members";
};
/**
 * @public
 */
export type EvaluateRead = (typeof EvaluateRead)[keyof typeof EvaluateRead];
/**
 * @public
 * @enum
 */
export declare const EvaluateSegmentLogic: {
    /**
     * A member must be in every segment.
     */
    readonly AND: "AND";
    /**
     * A member must be in at least one segment.
     */
    readonly OR: "OR";
};
/**
 * @public
 */
export type EvaluateSegmentLogic = (typeof EvaluateSegmentLogic)[keyof typeof EvaluateSegmentLogic];
/**
 * @public
 * @enum
 */
export declare const CompiledQueryLanguage: {
    /**
     * SPARQL, run on the entity's graph source.
     */
    readonly SPARQL: "SPARQL";
    /**
     * SQL, run on the entity's SQL data source.
     */
    readonly SQL: "SQL";
};
/**
 * @public
 */
export type CompiledQueryLanguage = (typeof CompiledQueryLanguage)[keyof typeof CompiledQueryLanguage];
/**
 * @public
 * @enum
 */
export declare const EvaluateStatus: {
    /**
     * The call was answered.
     */
    readonly OK: "ok";
    /**
     * The call was refused with a typed code.
     */
    readonly REFUSED: "refused";
};
/**
 * @public
 */
export type EvaluateStatus = (typeof EvaluateStatus)[keyof typeof EvaluateStatus];
/**
 * @public
 * @enum
 */
export declare const SqlDialect: {
    /**
     * Databricks SQL dialect.
     */
    readonly DATABRICKS: "DATABRICKS";
    /**
     * MySQL SQL dialect.
     */
    readonly MYSQL: "MYSQL";
    /**
     * PostgreSQL SQL dialect.
     */
    readonly POSTGRESQL: "POSTGRESQL";
    /**
     * Amazon Redshift SQL dialect.
     */
    readonly REDSHIFT: "REDSHIFT";
    /**
     * Snowflake SQL dialect.
     */
    readonly SNOWFLAKE: "SNOWFLAKE";
    /**
     * Trino SQL dialect.
     */
    readonly TRINO: "TRINO";
};
/**
 * @public
 */
export type SqlDialect = (typeof SqlDialect)[keyof typeof SqlDialect];
/**
 * @public
 * @enum
 */
export declare const JoinRelationship: {
    /**
     * Many members share one joined row (a lookup); does not fan.
     */
    readonly MANY_TO_ONE: "MANY_TO_ONE";
    /**
     * Many joined rows per member; fans the member row out.
     */
    readonly ONE_TO_MANY: "ONE_TO_MANY";
    /**
     * One joined row per member.
     */
    readonly ONE_TO_ONE: "ONE_TO_ONE";
};
/**
 * @public
 */
export type JoinRelationship = (typeof JoinRelationship)[keyof typeof JoinRelationship];
/**
 * @public
 * @enum
 */
export declare const FilterOp: {
    /**
     * Equal to.
     */
    readonly EQ: "EQ";
    /**
     * Greater than.
     */
    readonly GT: "GT";
    /**
     * Greater than or equal to.
     */
    readonly GTE: "GTE";
    /**
     * Less than.
     */
    readonly LT: "LT";
    /**
     * Less than or equal to.
     */
    readonly LTE: "LTE";
    /**
     * Not equal to.
     */
    readonly NE: "NE";
};
/**
 * @public
 */
export type FilterOp = (typeof FilterOp)[keyof typeof FilterOp];
/**
 * @public
 * @enum
 */
export declare const MeasureAgg: {
    /**
     * Average of a numeric column.
     */
    readonly AVG: "AVG";
    /**
     * Count of distinct members.
     */
    readonly COUNT: "COUNT";
    /**
     * Maximum of a column.
     */
    readonly MAX: "MAX";
    /**
     * Minimum of a column.
     */
    readonly MIN: "MIN";
    /**
     * Sum of a numeric column.
     */
    readonly SUM: "SUM";
};
/**
 * @public
 */
export type MeasureAgg = (typeof MeasureAgg)[keyof typeof MeasureAgg];
/**
 * @public
 * @enum
 */
export declare const ParamType: {
    /**
     * A graph entity resolved from the A-Box.
     */
    readonly ENTITY: "ENTITY";
    /**
     * One of a fixed set of allowed values.
     */
    readonly ENUM: "ENUM";
    /**
     * Numeric value, optionally bounded by minimum/maximum.
     */
    readonly NUMBER: "NUMBER";
    /**
     * A relative or absolute time window.
     */
    readonly TIME_WINDOW: "TIME_WINDOW";
};
/**
 * @public
 */
export type ParamType = (typeof ParamType)[keyof typeof ParamType];
/**
 * @public
 * @enum
 */
export declare const MetricKind: {
    /**
     * One aggregate over a dataset's field.
     */
    readonly AGGREGATE: "aggregate";
    /**
     * A fragment: parameters, joins, filters and measures over one table of one source.
     */
    readonly FRAGMENT: "fragment";
    /**
     * SQL dialect statements or one SPARQL query, run as written.
     */
    readonly RAW: "raw";
};
/**
 * @public
 */
export type MetricKind = (typeof MetricKind)[keyof typeof MetricKind];
/**
 * @public
 * @enum
 */
export declare const WarningSeverity: {
    /**
     * Blocking issue: the metric is rejected at create/update. This includes
     * SQL accepted by neither the persistence gate nor serve-time firewall,
     * an unapproved source, and a provably absent declared source table.
     */
    readonly ERROR: "ERROR";
    /**
     * Informational, non-blocking notice.
     */
    readonly INFO: "INFO";
    /**
     * Warning-level issue; non-fatal but should be reviewed.
     */
    readonly WARNING: "WARNING";
};
/**
 * @public
 */
export type WarningSeverity = (typeof WarningSeverity)[keyof typeof WarningSeverity];
/**
 * @public
 * @enum
 */
export declare const MetricDocumentFormat: {
    /**
     * Graph definitions with source binding by name and preserved foreign extensions.
     */
    readonly COA_NATIVE: "coa-native";
    /**
     * Raw governed documents bound to one registered source, with optional replacement.
     */
    readonly GOVERNED_DOCUMENTS: "governed-documents";
    /**
     * SQL and fragment metric records admitted through CreateMetric.
     */
    readonly METRIC_RECORDS: "metric-records";
    /**
     * OSI 1.0 through the existing synchronous or asynchronous import and export.
     */
    readonly OSI: "osi";
    /**
     * Apache Ossie 0.2 definitions, with their conversion and loss reports.
     */
    readonly OSSIE: "ossie";
};
/**
 * @public
 */
export type MetricDocumentFormat = (typeof MetricDocumentFormat)[keyof typeof MetricDocumentFormat];
/**
 * @public
 * @enum
 */
export declare const ExportFormat: {
    readonly INLINE: "inline";
    readonly S3: "s3";
};
/**
 * @public
 */
export type ExportFormat = (typeof ExportFormat)[keyof typeof ExportFormat];
/**
 * @public
 * @enum
 */
export declare const GovernedObjectKind: {
    /**
     * A dataset: a table of a data source, with its fields.
     */
    readonly DATASET: "dataset";
    /**
     * An entity: the thing a namespace counts and segments, keyed by a dataset.
     */
    readonly ENTITY: "entity";
    /**
     * A governed metric.
     */
    readonly METRIC: "metric";
    /**
     * A relationship between two datasets.
     */
    readonly RELATIONSHIP: "relationship";
    /**
     * A segment: a governed set of an entity's members (a SPARQL metric in the console).
     */
    readonly SEGMENT: "segment";
};
/**
 * @public
 */
export type GovernedObjectKind = (typeof GovernedObjectKind)[keyof typeof GovernedObjectKind];
/**
 * @public
 * @enum
 */
export declare const ExportSerialization: {
    /**
     * JSON, the default.
     */
    readonly JSON: "json";
    /**
     * YAML: the same document, which the matching import reads as it reads the JSON.
     */
    readonly YAML: "yaml";
};
/**
 * @public
 */
export type ExportSerialization = (typeof ExportSerialization)[keyof typeof ExportSerialization];
/**
 * @public
 * @enum
 */
export declare const ImportJobStatus: {
    readonly COMPLETED: "COMPLETED";
    readonly FAILED: "FAILED";
    readonly IN_PROGRESS: "IN_PROGRESS";
};
/**
 * @public
 */
export type ImportJobStatus = (typeof ImportJobStatus)[keyof typeof ImportJobStatus];
/**
 * @public
 * @enum
 */
export declare const SegmentAbsence: {
    /**
     * A member with no row or edge for the condition is not in the segment; a stored 0 or null
     * is never assumed.
     */
    readonly NO_ROW_OR_EDGE: "no_row_or_edge";
};
/**
 * @public
 */
export type SegmentAbsence = (typeof SegmentAbsence)[keyof typeof SegmentAbsence];
/**
 * @public
 * @enum
 */
export declare const SegmentComparisonOperator: {
    /**
     * Equal.
     */
    readonly EQ: "=";
    /**
     * Greater than (the template default for a score threshold).
     */
    readonly GT: ">";
    /**
     * Greater than or equal.
     */
    readonly GTE: ">=";
    /**
     * Less than.
     */
    readonly LT: "<";
    /**
     * Less than or equal.
     */
    readonly LTE: "<=";
};
/**
 * @public
 */
export type SegmentComparisonOperator = (typeof SegmentComparisonOperator)[keyof typeof SegmentComparisonOperator];
/**
 * @public
 * @enum
 */
export declare const SegmentParameterType: {
    /**
     * The IRI of a member of the parameter's entity class.
     */
    readonly ENTITY: "entity";
    /**
     * One of the declared allowed values.
     */
    readonly ENUM: "enum";
    /**
     * A decimal number, sent as a JSON number.
     */
    readonly NUMBER: "number";
};
/**
 * @public
 */
export type SegmentParameterType = (typeof SegmentParameterType)[keyof typeof SegmentParameterType];
/**
 * @public
 * @enum
 */
export declare const NamespaceStatus: {
    /**
     * The namespace is active and accepting reads and writes.
     */
    readonly ACTIVE: "ACTIVE";
    /**
     * The namespace is archived and read-only; mutations are rejected.
     */
    readonly ARCHIVED: "ARCHIVED";
    /**
     * The namespace and its resources have been fully deleted.
     */
    readonly DELETED: "DELETED";
    /**
     * The deletion pipeline failed; the namespace may be partially deleted.
     */
    readonly DELETE_FAILED: "DELETE_FAILED";
    /**
     * Deletion pipeline is running (async cleanup of child resources in
     * progress). Set immediately when DELETE /namespaces/{id} is accepted;
     * cleared to DELETED on success or DELETE_FAILED on error.
     */
    readonly DELETING: "DELETING";
};
/**
 * @public
 */
export type NamespaceStatus = (typeof NamespaceStatus)[keyof typeof NamespaceStatus];
/**
 * @public
 * @enum
 */
export declare const VkgHealthStatus: {
    /**
     * A task is running but its container health check is failing, so the
     * service cannot answer queries (e.g. the published R2RML/schema could not
     * be loaded). Distinct from UNAVAILABLE, which means no task is running.
     */
    readonly DEGRADED: "DEGRADED";
    /**
     * Running and able to translate queries.
     */
    readonly HEALTHY: "HEALTHY";
    /**
     * The service is starting up (deployment in progress); expected to become HEALTHY shortly.
     */
    readonly PROVISIONING: "PROVISIONING";
    /**
     * The service exists but is not currently serving (no running task).
     */
    readonly UNAVAILABLE: "UNAVAILABLE";
    /**
     * Not deployed yet, or the state could not be determined.
     */
    readonly UNKNOWN: "UNKNOWN";
};
/**
 * @public
 */
export type VkgHealthStatus = (typeof VkgHealthStatus)[keyof typeof VkgHealthStatus];
/**
 * @public
 * @enum
 */
export declare const IngestJobState: {
    /**
     * The ingest job finished successfully.
     */
    readonly COMPLETED: "completed";
    /**
     * Ingest finished writing; waiting for the just-written embeddings to
     * become searchable in the (eventually-consistent) vector index before
     * the job is reported COMPLETED.
     */
    readonly EMBEDDINGS_SYNC: "embeddings_sync";
    /**
     * The ingest job failed.
     */
    readonly FAILED: "failed";
    /**
     * The ingest job is queued and has not started yet.
     */
    readonly PENDING: "pending";
    /**
     * The ingest job is currently running.
     */
    readonly RUNNING: "running";
};
/**
 * @public
 */
export type IngestJobState = (typeof IngestJobState)[keyof typeof IngestJobState];
/**
 * @public
 * @enum
 */
export declare const OntologyDeploymentStatus: {
    /**
     * Every deploy step completed.
     */
    readonly DEPLOYED: "DEPLOYED";
    /**
     * The deployment is running.
     */
    readonly DEPLOYING: "DEPLOYING";
    /**
     * A deploy step failed; see `partial` and `error`.
     */
    readonly DEPLOY_FAILED: "DEPLOY_FAILED";
};
/**
 * @public
 */
export type OntologyDeploymentStatus = (typeof OntologyDeploymentStatus)[keyof typeof OntologyDeploymentStatus];
/**
 * @public
 * @enum
 */
export declare const OntologyVersionStatus: {
    /**
     * The snapshot is complete. The version can be deployed unless it is at or below the namespace's
     * `resetAfterVersion`, which marks the versions of a deleted ontology as retired.
     */
    readonly PUBLISHED: "PUBLISHED";
    /**
     * The version number is reserved and its snapshot is being written.
     */
    readonly PUBLISHING: "PUBLISHING";
    /**
     * Publishing failed; the version number stays as a gap.
     */
    readonly PUBLISH_FAILED: "PUBLISH_FAILED";
};
/**
 * @public
 */
export type OntologyVersionStatus = (typeof OntologyVersionStatus)[keyof typeof OntologyVersionStatus];
/**
 * @public
 * @enum
 */
export declare const GraphVertexKind: {
    /**
     * An annotation property (metadata such as labels or comments).
     */
    readonly ANNOTATION_PROPERTY: "annotation-property";
    /**
     * A blank (anonymous) node.
     */
    readonly BLANK_NODE: "blank-node";
    /**
     * An OWL/RDFS class.
     */
    readonly CLASS: "class";
    /**
     * A datatype property (relates individuals to literal values).
     */
    readonly DATATYPE_PROPERTY: "datatype-property";
    /**
     * A literal value node.
     */
    readonly LITERAL: "literal";
    /**
     * An object property (relates individuals to individuals).
     */
    readonly OBJECT_PROPERTY: "object-property";
    /**
     * The ontology header node itself.
     */
    readonly ONTOLOGY: "ontology";
    /**
     * A property of unspecified kind.
     */
    readonly PROPERTY: "property";
    /**
     * A vertex whose kind could not be determined.
     */
    readonly UNKNOWN: "unknown";
};
/**
 * @public
 */
export type GraphVertexKind = (typeof GraphVertexKind)[keyof typeof GraphVertexKind];
/**
 * @public
 * @enum
 */
export declare const OntologyFileFormat: {
    /**
     * JSON-LD (file-extension spelling).
     */
    readonly JSONLD: "jsonld";
    /**
     * JSON-LD.
     */
    readonly JSON_LD: "json-ld";
    /**
     * OWL in RDF/XML.
     */
    readonly OWL_XML: "owl-xml";
    /**
     * RDF/XML (media-type spelling).
     */
    readonly RDF_PLUS_XML: "rdf+xml";
    /**
     * RDF/XML.
     */
    readonly RDF_XML: "rdf-xml";
    /**
     * Turtle (file-extension spelling).
     */
    readonly TTL: "ttl";
    /**
     * Turtle.
     */
    readonly TURTLE: "turtle";
    /**
     * RDF/XML (short spelling).
     */
    readonly XML: "xml";
};
/**
 * @public
 */
export type OntologyFileFormat = (typeof OntologyFileFormat)[keyof typeof OntologyFileFormat];
/**
 * @public
 * @enum
 */
export declare const OntologyType: {
    /**
     * A foundational (upper / reference) ontology.
     */
    readonly FOUNDATIONAL: "foundational";
    /**
     * An ontology induced from data sources (e.g. tables).
     */
    readonly INDUCED: "induced";
    /**
     * An ontology created manually by a user.
     */
    readonly USER_CREATED: "user_created";
    /**
     * An ontology file a user uploaded (the web app's upload flow).
     */
    readonly USER_UPLOADED: "user_uploaded";
};
/**
 * @public
 */
export type OntologyType = (typeof OntologyType)[keyof typeof OntologyType];
/**
 * @public
 * @enum
 */
export declare const ProposalStatus: {
    /**
     * The accept published the proposal as version ``publishedVersion``; deploying that version is a
     * separate step (see ``autoDeployStatus``).
     */
    readonly ACCEPTED: "accepted";
    /**
     * In-flight state: a worker is publishing the accepted proposal as the namespace's next ontology version.
     */
    readonly ACCEPTING: "accepting";
    /**
     * An accept ran but its publish failed; ``acceptError`` gives the reason. Terminal for that
     * attempt, but the proposal stays re-acceptable: a failed publish leaves serving untouched, so
     * re-submitting ``AcceptProposal`` after fixing the cause publishes again.
     */
    readonly ACCEPT_FAILED: "accept_failed";
    /**
     * The proposal was cancelled.
     */
    readonly CANCELLED: "cancelled";
    /**
     * In-flight state of the accept pipeline before ontology versions, no longer entered: it waited
     * for the embeddings that accept wrote to become searchable. A proposal still in it counts as an
     * accept in progress.
     */
    readonly EMBEDDINGS_SYNC: "embeddings_sync";
    /**
     * Induction or acceptance failed.
     */
    readonly FAILED: "failed";
    /**
     * First in-flight state: induction triggered, a worker is building the ontology.
     */
    readonly INDUCING: "inducing";
    /**
     * The ontology finished building and the proposal awaits review.
     */
    readonly PENDING: "pending";
    /**
     * The proposal was rejected by a reviewer.
     */
    readonly REJECTED: "rejected";
    /**
     * The proposal's Turtle/R2RML content was revised by the user.
     */
    readonly UPDATED: "updated";
};
/**
 * @public
 */
export type ProposalStatus = (typeof ProposalStatus)[keyof typeof ProposalStatus];
/**
 * @public
 * @enum
 */
export declare const RuleKind: {
    /**
     * A cross-field rule: spans several properties or derives a value
     * (SHACL-AF sh:sparql / sh:rule). Compiles into rules_shacl.ttl.
     */
    readonly CROSS_FIELD: "cross_field";
    /**
     * A value rule: one property of a class (required, datatype, range,
     * pattern, allowed values). Compiles into constraints_shacl.ttl.
     */
    readonly VALUE: "value";
};
/**
 * @public
 */
export type RuleKind = (typeof RuleKind)[keyof typeof RuleKind];
/**
 * @public
 * @enum
 */
export declare const RuleStatus: {
    /**
     * Reviewed + enabled by a human; published to the SHACL artifact.
     */
    readonly ACTIVE: "active";
    /**
     * Reviewed + disabled; retained but not published.
     */
    readonly DISABLED: "disabled";
    /**
     * Awaiting human review (INFERRED / IMPORTED land here). Not published.
     */
    readonly PENDING_REVIEW: "pending_review";
};
/**
 * @public
 */
export type RuleStatus = (typeof RuleStatus)[keyof typeof RuleStatus];
/**
 * @public
 * @enum
 */
export declare const RuleSource: {
    /**
     * Discovered from a database constraint during induction.
     */
    readonly DB_CONSTRAINT: "db_constraint";
    /**
     * Generated from an imported file (pending human review).
     */
    readonly IMPORTED: "imported";
    /**
     * Inferred by the LLM from the namespace ontology (pending human review).
     */
    readonly LLM_INFERRED: "llm_inferred";
    /**
     * Authored manually by a steward.
     */
    readonly USER_ADDED: "user_added";
};
/**
 * @public
 */
export type RuleSource = (typeof RuleSource)[keyof typeof RuleSource];
/**
 * @public
 * @enum
 */
export declare const IncludeMode: {
    /**
     * Synonym for `report`.
     */
    readonly FULL: "full";
    /**
     * Return the full induction report including every entry in `report.matches`.
     * May exceed the 6MB response cap on large inductions — intended for
     * debugging, not for polling.
     */
    readonly REPORT: "report";
};
/**
 * @public
 */
export type IncludeMode = (typeof IncludeMode)[keyof typeof IncludeMode];
/**
 * @public
 * @enum
 */
export declare const MatchType: {
    /**
     * An ambiguous match requiring review.
     */
    readonly AMBIGUOUS: "ambiguous";
    /**
     * An exact match to an existing concept.
     */
    readonly EXACT: "exact";
    /**
     * A high-confidence match to an existing concept.
     */
    readonly HIGH_CONFIDENCE: "high_confidence";
    /**
     * No match found — a novel concept was created.
     */
    readonly NOVEL: "novel";
};
/**
 * @public
 */
export type MatchType = (typeof MatchType)[keyof typeof MatchType];
/**
 * @public
 * @enum
 */
export declare const InductionSourceType: {
    /**
     * A document-to-table bridge run (`bridge_to_tables` strategy) over an
     * accepted ontology. Its result is a pending proposal (or none on a dry
     * run); `bridgeReport.proposalId` names it.
     */
    readonly BRIDGE: "BRIDGE";
    /**
     * A structured (table-to-ontology) induction run.
     */
    readonly STRUCTURED: "STRUCTURED";
    /**
     * An unstructured (knowledge-graph-to-ontology) induction run.
     */
    readonly UNSTRUCTURED: "UNSTRUCTURED";
};
/**
 * @public
 */
export type InductionSourceType = (typeof InductionSourceType)[keyof typeof InductionSourceType];
/**
 * @public
 * @enum
 */
export declare const InductionJobStatus: {
    /**
     * Unstructured stage: applying induction rules.
     */
    readonly APPLYING_RULES: "applying_rules";
    /**
     * Building the induced ontology.
     */
    readonly BUILDING_ONTOLOGY: "building_ontology";
    /**
     * The induction job finished successfully.
     */
    readonly COMPLETED: "completed";
    /**
     * Unstructured stage: running entailment/reasoning.
     */
    readonly ENTAILMENT: "entailment";
    /**
     * The induction job failed.
     */
    readonly FAILED: "failed";
    /**
     * Fetching data source metadata (schema, constraints, relationships).
     */
    readonly FETCHING_METADATA: "fetching_metadata";
    /**
     * Unstructured stage: generating concept descriptions.
     */
    readonly GENERATING_DESCRIPTIONS: "generating_descriptions";
    /**
     * Generating embeddings for matching.
     */
    readonly GENERATING_EMBEDDINGS: "generating_embeddings";
    /**
     * Loading the existing ontologies to ground against.
     */
    readonly LOADING_GROUNDING_ONTOLOGIES: "loading_grounding_ontologies";
    /**
     * Matching induced concepts against grounding ontologies.
     */
    readonly MATCHING: "matching";
    /**
     * The job is queued and has not started.
     */
    readonly PENDING: "pending";
    /**
     * Unstructured stage: querying the Neptune knowledge graph.
     */
    readonly QUERYING_NEPTUNE: "querying_neptune";
    /**
     * Unstructured stage: resolving concept IRIs.
     */
    readonly RESOLVING_IRIS: "resolving_iris";
    /**
     * Bridge job (`bridge_to_tables` strategy) in progress. The current step
     * is in the job's `progress` field. A bridge job goes
     * pending → running → completed | failed.
     */
    readonly RUNNING: "running";
    /**
     * Unstructured stage: sampling graph data.
     */
    readonly SAMPLING: "sampling";
    /**
     * Unstructured stage: serializing the induced ontology.
     */
    readonly SERIALIZING: "serializing";
    /**
     * Persisting the induced ontology and proposal.
     */
    readonly STORING: "storing";
};
/**
 * @public
 */
export type InductionJobStatus = (typeof InductionJobStatus)[keyof typeof InductionJobStatus];
/**
 * @public
 * @enum
 */
export declare const ProposalValidationSeverity: {
    /**
     * An error-level finding.
     */
    readonly ERROR: "error";
    /**
     * An informational finding.
     */
    readonly INFO: "info";
    /**
     * A warning-level finding.
     */
    readonly WARNING: "warning";
};
/**
 * @public
 */
export type ProposalValidationSeverity = (typeof ProposalValidationSeverity)[keyof typeof ProposalValidationSeverity];
/**
 * @public
 * @enum
 */
export declare const ProposalValidationTier: {
    /**
     * Tier 1: the core validators. Their findings do not block acceptance; the value
     * keeps its earlier name.
     */
    readonly TIER1_BLOCKING: "tier1_blocking";
    /**
     * Tier 2: scoring validators (findings contribute to a quality score).
     */
    readonly TIER2_SCORING: "tier2_scoring";
    /**
     * Tier 3: review validators (findings surfaced for human review).
     */
    readonly TIER3_REVIEW: "tier3_review";
};
/**
 * @public
 */
export type ProposalValidationTier = (typeof ProposalValidationTier)[keyof typeof ProposalValidationTier];
/**
 * @public
 * @enum
 */
export declare const ProposalValidationJobStatus: {
    /**
     * The validation job finished successfully.
     */
    readonly COMPLETED: "completed";
    /**
     * The validation job failed.
     */
    readonly FAILED: "failed";
    /**
     * The validation job is queued and has not started.
     */
    readonly PENDING: "pending";
    /**
     * The validation job is running.
     */
    readonly RUNNING: "running";
};
/**
 * @public
 */
export type ProposalValidationJobStatus = (typeof ProposalValidationJobStatus)[keyof typeof ProposalValidationJobStatus];
/**
 * @public
 * @enum
 */
export declare const GroundingMode: {
    /**
     * Default — always defers to the LLM reranker for domain verification.
     */
    readonly ENHANCED: "ENHANCED";
    /**
     * Grounding disabled — induced classes are never aligned to existing ontologies.
     */
    readonly NONE: "NONE";
    /**
     * Auto-grounds exact-name matches against existing ontologies.
     */
    readonly STANDARD: "STANDARD";
};
/**
 * @public
 */
export type GroundingMode = (typeof GroundingMode)[keyof typeof GroundingMode];
/**
 * @public
 * @enum
 */
export declare const InductionStrategy: {
    /**
     * Document-to-table bridge, run on its own on the namespace's already
     * accepted ontology named by `ontologyUriPrefix`. Links document-induced
     * classes to table and column classes and proposes document-derived
     * definitions for those tables and columns. Needs an accepted table
     * ontology with R2RML mappings into which a document induction was also
     * accepted (the same ontology). Writes nothing itself: the completed job
     * names a pending proposal (`bridgeReport.proposalId`) holding the touched
     * tables with their new definitions, which is reviewed and accepted like
     * any other proposal. `datasourceIds` is ignored; send an empty list.
     * Returns a `jobId` to poll with GetInductionJob.
     */
    readonly BRIDGE_TO_TABLES: "bridge_to_tables";
    /**
     * The RIGOR ontology induction strategy. Available only for namespaces
     * whose language has the primary subtag `en`; any other namespace is
     * rejected with a validation error before a job starts.
     */
    readonly RIGOR_ONTOLOGY: "rigor_ontology";
    /**
     * Structured strategy: induce an ontology directly from relational table schemas.
     */
    readonly TABLE_TO_ONTOLOGY: "table_to_ontology";
    /**
     * Unstructured strategy: induce an ontology from a lexical knowledge graph.
     */
    readonly UNSTRUCTURED_LEXICAL_GRAPH: "unstructured_lexical_graph";
};
/**
 * @public
 */
export type InductionStrategy = (typeof InductionStrategy)[keyof typeof InductionStrategy];
/**
 * @public
 * @enum
 */
export declare const RoleScope: {
    /**
     * The role applies within a single namespace.
     */
    readonly NAMESPACE: "NAMESPACE";
    /**
     * The role applies platform-wide, across all namespaces.
     */
    readonly PLATFORM: "PLATFORM";
};
/**
 * @public
 */
export type RoleScope = (typeof RoleScope)[keyof typeof RoleScope];
/**
 * @public
 * @enum
 */
export declare const SourceStatus: {
    /**
     * Async bulk approve worker failed; client may retry by calling
     * ApproveSource again (database sources only)
     */
    readonly APPROVAL_FAILED: "APPROVAL_FAILED";
    /**
     * All tables reviewed and approved (database sources only)
     */
    readonly APPROVED: "APPROVED";
    /**
     * Bulk approve in progress — async worker is writing DataZone revisions
     * (database sources only)
     */
    readonly APPROVING: "APPROVING";
    /**
     * Processing completed successfully (document sources)
     */
    readonly COMPLETED: "COMPLETED";
    /**
     * Fully deleted
     */
    readonly DELETED: "DELETED";
    /**
     * Deletion failed
     */
    readonly DELETE_FAILED: "DELETE_FAILED";
    /**
     * Deletion in progress
     */
    readonly DELETING: "DELETING";
    /**
     * AI metadata enrichment in progress (database sources only)
     */
    readonly ENRICHING: "ENRICHING";
    /**
     * Enrichment complete, awaiting human review (database sources only)
     */
    readonly PENDING_REVIEW: "PENDING_REVIEW";
    /**
     * Source registered, pipeline not yet started
     */
    readonly REGISTERED: "REGISTERED";
    /**
     * Bulk reject completed — the source and all its tables/columns are
     * rejected. Terminal: no further review transitions are allowed; the
     * steward must re-onboard a new source (database sources only)
     */
    readonly REJECTED: "REJECTED";
    /**
     * Bulk reject in progress — async worker is writing DataZone revisions
     * (database sources only)
     */
    readonly REJECTING: "REJECTING";
    /**
     * Async bulk reject worker failed; client may retry by calling
     * RejectSource again (database sources only)
     */
    readonly REJECTION_FAILED: "REJECTION_FAILED";
    /**
     * A re-scan of an already-APPROVED source detected changes that are
     * awaiting steward review. Distinct from PENDING_REVIEW (initial
     * enrichment) so the UI can show "approved source, N changes to review"
     * and so downstream consumers that gate on APPROVED treat the source as
     * not-currently-approved while its drift is under review. On approve the
     * source returns to APPROVED; on reject it returns to APPROVED unchanged.
     * (database sources only)
     */
    readonly RESCAN_REVIEW: "RESCAN_REVIEW";
    /**
     * Pipeline is running (schema discovery or document ingestion)
     */
    readonly SCANNING: "SCANNING";
    /**
     * LLM entity extraction in progress (document sources only)
     */
    readonly SCANNING_ENTITY_EXTRACTION: "SCANNING_ENTITY_EXTRACTION";
    /**
     * Knowledge graph build in progress (document sources only)
     */
    readonly SCANNING_KG_BUILD: "SCANNING_KG_BUILD";
    /**
     * Processing failed
     */
    readonly SCAN_FAILED: "SCAN_FAILED";
    /**
     * The ingestion was stopped and the stopped run's data was verified
     * removed. Data from earlier completed runs is kept (document sources
     * only).
     */
    readonly SCAN_STOPPED: "SCAN_STOPPED";
    /**
     * A stop was accepted and the stopped run's data is being removed.
     * Answers keep coming from the last completed run. Rescan and delete wait
     * until the stop ends (document sources only).
     */
    readonly STOPPING: "STOPPING";
    /**
     * The stopped run's data could not be removed. Answers keep coming from
     * the last completed run. Stop again to retry the removal, or delete the
     * source (document sources only).
     */
    readonly STOP_FAILED: "STOP_FAILED";
};
/**
 * @public
 */
export type SourceStatus = (typeof SourceStatus)[keyof typeof SourceStatus];
/**
 * @public
 * @enum
 */
export declare const GlueExecutionEngine: {
    /**
     * Execute via Amazon Athena (default).
     */
    readonly ATHENA: "ATHENA";
    /**
     * Execute via Amazon Redshift Serverless `awsdatacatalog` auto-mount.
     */
    readonly REDSHIFT: "REDSHIFT";
};
/**
 * @public
 */
export type GlueExecutionEngine = (typeof GlueExecutionEngine)[keyof typeof GlueExecutionEngine];
/**
 * @public
 * @enum
 */
export declare const DatabaseEngine: {
    /**
     * MySQL database engine.
     */
    readonly MYSQL: "MYSQL";
    /**
     * Oracle database engine.
     */
    readonly ORACLE: "ORACLE";
    /**
     * PostgreSQL database engine.
     */
    readonly POSTGRESQL: "POSTGRESQL";
    /**
     * Amazon Redshift database engine.
     */
    readonly REDSHIFT: "REDSHIFT";
    /**
     * Snowflake database engine.
     */
    readonly SNOWFLAKE: "SNOWFLAKE";
    /**
     * Microsoft SQL Server database engine.
     */
    readonly SQLSERVER: "SQLSERVER";
};
/**
 * @public
 */
export type DatabaseEngine = (typeof DatabaseEngine)[keyof typeof DatabaseEngine];
/**
 * @public
 * @enum
 */
export declare const SparqlAuthMode: {
    /**
     * AWS Signature V4 with the caller's IAM role. No credential secret.
     */
    readonly SIGV4: "sigv4";
};
/**
 * @public
 */
export type SparqlAuthMode = (typeof SparqlAuthMode)[keyof typeof SparqlAuthMode];
/**
 * @public
 * @enum
 */
export declare const SparqlStore: {
    /**
     * Amazon Neptune (SPARQL 1.1 over HTTPS, SigV4/IAM auth).
     */
    readonly NEPTUNE: "neptune";
};
/**
 * @public
 */
export type SparqlStore = (typeof SparqlStore)[keyof typeof SparqlStore];
/**
 * @public
 * @enum
 */
export declare const ExtractionMode: {
    /**
     * Extract documents in a single continuous pass.
     */
    readonly CONTINUOUS: "continuous";
    /**
     * Extract documents as separated units.
     */
    readonly SEPARATED: "separated";
};
/**
 * @public
 */
export type ExtractionMode = (typeof ExtractionMode)[keyof typeof ExtractionMode];
/**
 * @public
 * @enum
 */
export declare const OntologyAuthority: {
    /**
     * Adopt the ontology's names for the terms it declares; keep facts it does
     * not cover. The default when an ontology is selected.
     */
    readonly ALIGN: "align";
    /**
     * Additionally drop facts that do not conform to the ontology — unknown
     * entity/relationship types, or values failing a declared datatype,
     * domain or range.
     */
    readonly STRICT: "strict";
};
/**
 * @public
 */
export type OntologyAuthority = (typeof OntologyAuthority)[keyof typeof OntologyAuthority];
/**
 * @public
 * @enum
 */
export declare const PdfTextExtraction: {
    /**
     * Read the PDF's own text layer only. Cheapest; loses visual meaning.
     */
    readonly EMBEDDED_TEXT: "embedded_text";
    /**
     * Render every page and interpret it with a multimodal LLM. Highest fidelity
     * for drawings and spec tables; billed per page.
     */
    readonly VISION_LLM: "vision_llm";
};
/**
 * @public
 */
export type PdfTextExtraction = (typeof PdfTextExtraction)[keyof typeof PdfTextExtraction];
/**
 * @public
 * @enum
 */
export declare const SourceType: {
    /**
     * A structured database source.
     */
    readonly DATABASE: "DATABASE";
    /**
     * An unstructured documents source.
     */
    readonly DOCUMENTS: "DOCUMENTS";
};
/**
 * @public
 */
export type SourceType = (typeof SourceType)[keyof typeof SourceType];
/**
 * @public
 * @enum
 */
export declare const QueryEngine: {
    /**
     * Query via Amazon Athena — native Glue catalog, or a JDBC federated catalog.
     */
    readonly ATHENA: "ATHENA";
    /**
     * Query the database directly over JDBC (no Athena).
     */
    readonly JDBC: "JDBC";
    /**
     * Query Glue/Iceberg tables via Amazon Redshift Serverless using the
     * `awsdatacatalog` auto-mount (an alternative execution engine to Athena
     * for Glue-backed sources; opt-in per source via
     * GlueConfiguration.executionEngine).
     */
    readonly REDSHIFT: "REDSHIFT";
};
/**
 * @public
 */
export type QueryEngine = (typeof QueryEngine)[keyof typeof QueryEngine];
/**
 * @public
 * @enum
 */
export declare const PreprocessingIssueType: {
    /**
     * The file errored during preprocessing. Also covers a file that was
     * ingested with pages missing; the reason names those pages.
     */
    readonly ERROR: "error";
    /**
     * The file was skipped during preprocessing or dropped by content screening.
     */
    readonly SKIPPED: "skipped";
};
/**
 * @public
 */
export type PreprocessingIssueType = (typeof PreprocessingIssueType)[keyof typeof PreprocessingIssueType];
/**
 * @public
 * @enum
 */
export declare const SourceSubType: {
    /**
     * Structured: customer-authored AWS Athena Query Federation SDK connector
     * (a Lambda in the customer's account), registered as a Lambda-backed
     * Athena data catalog and queried through Athena
     */
    readonly CUSTOM_CONNECTOR: "CUSTOM_CONNECTOR";
    /**
     * Structured: a Databricks SQL Warehouse, reached through the connector
     * this service deploys and operates itself. Like CUSTOM_CONNECTOR it is a
     * Lambda-backed Athena data catalog, but the connector is ours rather than
     * the customer's: one Lambda per deployment serves every such source,
     * selecting each source's workspace and credential from the Athena catalog
     * name it is invoked under.
     */
    readonly DATABRICKS_SQL_WAREHOUSE: "DATABRICKS_SQL_WAREHOUSE";
    /**
     * Structured: AWS Glue Data Catalog database
     */
    readonly GLUE_DATABASE: "GLUE_DATABASE";
    /**
     * Structured: JDBC-connected relational database
     */
    readonly JDBC_DATABASE: "JDBC_DATABASE";
    /**
     * Unstructured: direct file upload
     */
    readonly LOCAL_UPLOAD: "LOCAL_UPLOAD";
    /**
     * Structured: an RDF graph store queried natively over SPARQL 1.1 (e.g.
     * Amazon Neptune). NL→SPARQL executes directly against the source endpoint;
     * no Glue catalog and no schema scan — the ontology is imported separately.
     * The engine is `SparqlConfiguration.store`, not a further sub-type.
     */
    readonly RDF_SPARQL: "RDF_SPARQL";
    /**
     * Unstructured: S3 bucket prefix
     */
    readonly S3: "S3";
};
/**
 * @public
 */
export type SourceSubType = (typeof SourceSubType)[keyof typeof SourceSubType];
/**
 * @public
 * @enum
 */
export declare const SourceScanJobStatus: {
    /**
     * Scan job was cancelled.
     */
    readonly CANCELLED: "CANCELLED";
    /**
     * Scan job completed successfully.
     */
    readonly COMPLETED: "COMPLETED";
    /**
     * Scan job is discovering tables and schema.
     */
    readonly DISCOVERING: "DISCOVERING";
    /**
     * Scan job is enriching metadata.
     */
    readonly ENRICHING: "ENRICHING";
    /**
     * Scan job failed.
     */
    readonly FAILED: "FAILED";
    /**
     * Scan job is running.
     */
    readonly IN_PROGRESS: "IN_PROGRESS";
};
/**
 * @public
 */
export type SourceScanJobStatus = (typeof SourceScanJobStatus)[keyof typeof SourceScanJobStatus];
/**
 * @public
 * @enum
 */
export declare const ReviewStatus: {
    /**
     * Reviewed and approved.
     */
    readonly APPROVED: "APPROVED";
    /**
     * Awaiting steward review.
     */
    readonly PENDING_REVIEW: "PENDING_REVIEW";
    /**
     * Reviewed and rejected.
     */
    readonly REJECTED: "REJECTED";
};
/**
 * @public
 */
export type ReviewStatus = (typeof ReviewStatus)[keyof typeof ReviewStatus];
/**
 * @public
 * @enum
 */
export declare const RescanChangeKind: {
    /**
     * Primary key or foreign keys.
     */
    readonly CONSTRAINT: "CONSTRAINT";
    /**
     * Source-derived comment on the table or column.
     */
    readonly DESCRIPTION: "DESCRIPTION";
    /**
     * Column distinct-value sample. Reserved: sampled values are data churn
     * rather than a schema change, so the diff does not emit this today. Kept
     * for a planned re-induction signal.
     */
    readonly SAMPLED_VALUES: "SAMPLED_VALUES";
    /**
     * Physical shape: data type, nullability, partition flag, storage format,
     * location, or partition keys.
     */
    readonly SCHEMA: "SCHEMA";
};
/**
 * @public
 */
export type RescanChangeKind = (typeof RescanChangeKind)[keyof typeof RescanChangeKind];
/**
 * @public
 * @enum
 */
export declare const RescanColumnChangeStatus: {
    /**
     * Present in the fresh scan, absent from the last approved scan.
     */
    readonly ADDED: "added";
    /**
     * Present in both, but one or more source-owned fields differ.
     */
    readonly MODIFIED: "modified";
    /**
     * Present in the last approved scan, gone from the source. Deleted on
     * approve unless the steward keeps it.
     */
    readonly REMOVED: "removed";
};
/**
 * @public
 */
export type RescanColumnChangeStatus = (typeof RescanColumnChangeStatus)[keyof typeof RescanColumnChangeStatus];
/**
 * @public
 * @enum
 */
export declare const ReviewDecision: {
    /**
     * Approve the metadata.
     */
    readonly APPROVED: "APPROVED";
    /**
     * Reject the metadata.
     */
    readonly REJECTED: "REJECTED";
};
/**
 * @public
 */
export type ReviewDecision = (typeof ReviewDecision)[keyof typeof ReviewDecision];
/**
 * @public
 * @enum
 */
export declare const ScanJobEventType: {
    /**
     * A steward approve/reject decision (including re-scan approve/reject).
     */
    readonly REVIEW: "REVIEW";
    /**
     * A discovery/enrichment scan of the source.
     */
    readonly SCAN: "SCAN";
};
/**
 * @public
 */
export type ScanJobEventType = (typeof ScanJobEventType)[keyof typeof ScanJobEventType];
/**
 * @public
 * @enum
 */
export declare const ScanTrigger: {
    /**
     * Rescan fired by a matched upstream event rule.
     */
    readonly EVENT: "EVENT";
    /**
     * First scan, run when the source was connected.
     */
    readonly INITIAL: "INITIAL";
    /**
     * User-initiated rescan (UI or API).
     */
    readonly MANUAL: "MANUAL";
    /**
     * Rescan fired by a configured recurring schedule.
     */
    readonly SCHEDULED: "SCHEDULED";
};
/**
 * @public
 */
export type ScanTrigger = (typeof ScanTrigger)[keyof typeof ScanTrigger];
