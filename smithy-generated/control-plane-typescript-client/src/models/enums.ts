// smithy-typescript generated code
/**
 * @public
 * @enum
 */
export const PrincipalType = {
  /**
   * A non-human agent identity (e.g. a service or automation).
   */
  AGENT: "Agent",
  /**
   * A group of users; the grant applies to all members.
   */
  GROUP: "Group",
  /**
   * An individual user identity.
   */
  USER: "User",
} as const;
/**
 * @public
 */
export type PrincipalType = (typeof PrincipalType)[keyof typeof PrincipalType];

/**
 * @public
 * @enum
 */
export const StudioConflictCode = {
  /**
   * The change set was already applied or discarded: `status` says which.
   */
  CHANGE_SET_NOT_PENDING: "ChangeSetNotPending",
  /**
   * The draft changed after the assistant proposed the change set, and it no longer applies:
   * `opIndex` is the op that fails and `revision` the revision it was tried on. The change set is
   * now `stale`.
   */
  CHANGE_SET_STALE: "ChangeSetStale",
  /**
   * The conversation holds 300 messages, the most it can.
   */
  CONVERSATION_FULL: "ConversationFull",
  /**
   * The request named another revision than the current one: `revision` is the current one. A
   * write that already landed and is sent again gets this too, and `revision` shows it landed.
   * Reload the draft and retry against `revision`.
   */
  DRAFT_CONFLICT: "DraftConflict",
  /**
   * The change does not apply to the draft, or names an op id the draft does not have: `opIndex`
   * is the position of the op that fails, when one does.
   */
  INVALID_CHANGE: "InvalidChange",
  /**
   * The draft is already built on the newest version.
   */
  NOTHING_TO_REBASE: "NothingToRebase",
  /**
   * No undone change set is left to redo.
   */
  NOTHING_TO_REDO: "NothingToRedo",
  /**
   * No change set is in effect to undo.
   */
  NOTHING_TO_UNDO: "NothingToUndo",
  /**
   * The proposal is not in review (`pending`, `updated` or `accept_failed`), so its draft cannot
   * change, or be opened when there is none yet: `status` is the proposal's status.
   */
  PROPOSAL_NOT_EDITABLE: "ProposalNotEditable",
  /**
   * Some ops do not replay on the newest version: `failures` lists them and `revision` is the
   * unchanged revision. Rebase again with their `opId`s in `skipOps`.
   */
  REBASE_FAILED: "RebaseFailed",
  /**
   * A newer version was published after the draft was built: `baseVersion` is the version it was
   * built on and `headVersion` the newest one, each null when there is none. Rebase, then accept
   * again.
   */
  REBASE_REQUIRED: "RebaseRequired",
  /**
   * Another refusal, which `message` describes: the namespace publishes another ontology, the
   * proposal has no ontology or cannot be merged onto the newest version, it was edited during
   * each of three builds of the draft, or a new revision could not be claimed.
   */
  STUDIO_CONFLICT: "StudioConflict",
  /**
   * The proposal is open in the Ontology designer, so its Turtle cannot be edited directly: edit it
   * in the designer.
   */
  STUDIO_DRAFT_OPEN: "StudioDraftOpen",
  /**
   * The namespace holds 200 competency questions, the most it can.
   */
  TOO_MANY_QUESTIONS: "TooManyQuestions",
  /**
   * Another turn of the assistant is still running: `turnId` names it when it is known. Poll its
   * events.
   */
  TURN_IN_PROGRESS: "TurnInProgress",
} as const;
/**
 * @public
 */
export type StudioConflictCode = (typeof StudioConflictCode)[keyof typeof StudioConflictCode];

/**
 * @public
 * @enum
 */
export const StudioChangeSetStatus = {
  /**
   * Applied as a revision (all of its ops or some).
   */
  APPLIED: "applied",
  /**
   * Discarded by the user.
   */
  DISCARDED: "discarded",
  /**
   * Waiting for the user.
   */
  PENDING: "pending",
} as const;
/**
 * @public
 */
export type StudioChangeSetStatus = (typeof StudioChangeSetStatus)[keyof typeof StudioChangeSetStatus];

/**
 * @public
 * @enum
 */
export const StudioRenameKind = {
  /**
   * It was merged into another class (`merge_classes`).
   */
  MERGED: "merged",
  /**
   * Its IRI was changed (`change_iri`).
   */
  RENAMED: "renamed",
} as const;
/**
 * @public
 */
export type StudioRenameKind = (typeof StudioRenameKind)[keyof typeof StudioRenameKind];

/**
 * @public
 * @enum
 */
export const StudioFindingSeverity = {
  /**
   * The draft is wrong: a dangling domain or range, a subclass cycle, a class as a datatype range.
   */
  ERROR: "error",
  /**
   * Worth a look: a class with no relationship, parent or attribute.
   */
  INFO: "info",
  /**
   * Likely a mistake: a missing or duplicate label, or a domain or range outside the draft's IRI space.
   */
  WARNING: "warning",
} as const;
/**
 * @public
 */
export type StudioFindingSeverity = (typeof StudioFindingSeverity)[keyof typeof StudioFindingSeverity];

/**
 * @public
 * @enum
 */
export const StudioEdgeKind = {
  /**
   * An object property from its domain class to its range class.
   */
  OBJECT_PROPERTY: "objectProperty",
  /**
   * Child `rdfs:subClassOf` parent.
   */
  SUBCLASS_OF: "subClassOf",
} as const;
/**
 * @public
 */
export type StudioEdgeKind = (typeof StudioEdgeKind)[keyof typeof StudioEdgeKind];

/**
 * @public
 * @enum
 */
export const StudioGraphMode = {
  /**
   * One class and its neighbours up to two hops (always above 150 classes).
   */
  FOCUS: "focus",
  /**
   * Every class of the draft.
   */
  FULL: "full",
} as const;
/**
 * @public
 */
export type StudioGraphMode = (typeof StudioGraphMode)[keyof typeof StudioGraphMode];

/**
 * @public
 * @enum
 */
export const StudioTermKind = {
  /**
   * An `owl:Class`.
   */
  CLASS: "class",
  /**
   * An `owl:DatatypeProperty` (an attribute with an XSD range).
   */
  DATATYPE_PROPERTY: "datatypeProperty",
  /**
   * An `owl:ObjectProperty` (a relationship between classes).
   */
  OBJECT_PROPERTY: "objectProperty",
} as const;
/**
 * @public
 */
export type StudioTermKind = (typeof StudioTermKind)[keyof typeof StudioTermKind];

/**
 * @public
 * @enum
 */
export const StudioMatchKind = {
  /**
   * `skos:closeMatch`.
   */
  CLOSE: "close",
  /**
   * `skos:exactMatch`.
   */
  EXACT: "exact",
} as const;
/**
 * @public
 */
export type StudioMatchKind = (typeof StudioMatchKind)[keyof typeof StudioMatchKind];

/**
 * @public
 * @enum
 */
export const StudioQueryLanguage = {
  /**
   * openCypher, read clauses only.
   */
  CYPHER: "cypher",
  /**
   * SPARQL 1.1: `SELECT`, `ASK`, `CONSTRUCT` or `DESCRIBE`.
   */
  SPARQL: "sparql",
} as const;
/**
 * @public
 */
export type StudioQueryLanguage = (typeof StudioQueryLanguage)[keyof typeof StudioQueryLanguage];

/**
 * @public
 * @enum
 */
export const StudioQueryTarget = {
  /**
   * The draft's current revision (SPARQL).
   */
  DRAFT: "draft",
  /**
   * The documents' lexical graph (Cypher).
   */
  LEXICAL: "lexical",
} as const;
/**
 * @public
 */
export type StudioQueryTarget = (typeof StudioQueryTarget)[keyof typeof StudioQueryTarget];

/**
 * @public
 * @enum
 */
export const StudioChatEventType = {
  /**
   * The assistant's answer (`text`).
   */
  ANSWER: "answer",
  /**
   * A change set the assistant proposed (`changeSetId`, `opSummaries`).
   */
  CHANGE_SET: "change_set",
  /**
   * A query the assistant ran (`language`, `target`, `query`, `rowCount`); the chat offers to open it in the query console.
   */
  QUERY: "query",
  /**
   * Competency questions the assistant suggested (`questions`); the chat offers to add each to the namespace's questions.
   */
  QUESTION_SUGGESTIONS: "question_suggestions",
  /**
   * What the assistant said while it called tools (`text`).
   */
  THINKING: "thinking",
  /**
   * A tool call (`tool`, `input`).
   */
  TOOL_CALL: "tool_call",
  /**
   * A tool's result (`tool`, `status`, `summary`).
   */
  TOOL_RESULT: "tool_result",
  /**
   * The end of the turn (`status`, `message`, `messageCode`).
   */
  TURN_ENDED: "turn_ended",
  /**
   * The user's message (`text`, `author`, `selection`).
   */
  USER_MESSAGE: "user_message",
} as const;
/**
 * @public
 */
export type StudioChatEventType = (typeof StudioChatEventType)[keyof typeof StudioChatEventType];

/**
 * @public
 * @enum
 */
export const StudioTurnStatus = {
  /**
   * The assistant answered.
   */
  COMPLETED: "completed",
  /**
   * The turn stopped on an error, or its worker died.
   */
  FAILED: "failed",
  /**
   * The turn ended early: it reached its tool or time budget and answered with what it had, or the
   * content filter blocked the message (in a check, the competency question) and the assistant did
   * not answer. The `messageCode` of its `turn_ended` event says which.
   */
  LIMITED: "limited",
  /**
   * The assistant is still working; poll the events.
   */
  RUNNING: "running",
} as const;
/**
 * @public
 */
export type StudioTurnStatus = (typeof StudioTurnStatus)[keyof typeof StudioTurnStatus];

/**
 * @public
 * @enum
 */
export const StudioChangeKind = {
  /**
   * A change set was applied.
   */
  APPLY: "apply",
  /**
   * The draft was opened (revision 0, or the first free number).
   */
  OPEN: "open",
  /**
   * The draft was rebuilt on a newer version and its user ops replayed.
   */
  REBASE: "rebase",
  /**
   * An undone change set was applied again.
   */
  REDO: "redo",
  /**
   * The newest change set in effect was undone.
   */
  UNDO: "undo",
} as const;
/**
 * @public
 */
export type StudioChangeKind = (typeof StudioChangeKind)[keyof typeof StudioChangeKind];

/**
 * @public
 * @enum
 */
export const StudioChangeSource = {
  /**
   * A change set the assistant proposed and the user applied.
   */
  AGENT: "agent",
  /**
   * A direct edit, an undo, a redo or a rebase.
   */
  USER: "user",
} as const;
/**
 * @public
 */
export type StudioChangeSource = (typeof StudioChangeSource)[keyof typeof StudioChangeSource];

/**
 * @public
 * @enum
 */
export const StudioQueryCellType = {
  /**
   * A blank node.
   */
  BNODE: "bnode",
  /**
   * A literal, with its `datatype` or `lang`.
   */
  LITERAL: "literal",
  /**
   * An IRI.
   */
  URI: "uri",
  /**
   * A Cypher value that is not a string, as JSON.
   */
  VALUE: "value",
} as const;
/**
 * @public
 */
export type StudioQueryCellType = (typeof StudioQueryCellType)[keyof typeof StudioQueryCellType];

/**
 * @public
 * @enum
 */
export const StudioQuestionStatus = {
  /**
   * The draft answers it: the query returns rows.
   */
  ANSWERABLE: "answerable",
  /**
   * The schema can express it, but no data answers it yet.
   */
  EXPRESSIBLE: "expressible",
  /**
   * Classes or relationships it needs are missing.
   */
  NOT_EXPRESSIBLE: "not_expressible",
} as const;
/**
 * @public
 */
export type StudioQuestionStatus = (typeof StudioQuestionStatus)[keyof typeof StudioQuestionStatus];

/**
 * @public
 * @enum
 */
export const StudioPreviewMark = {
  /**
   * The change set adds it.
   */
  ADDED: "added",
  /**
   * The change set changes it (for a class: its own facts or one of its attributes).
   */
  CHANGED: "changed",
  /**
   * The change set removes it.
   */
  REMOVED: "removed",
} as const;
/**
 * @public
 */
export type StudioPreviewMark = (typeof StudioPreviewMark)[keyof typeof StudioPreviewMark];

/**
 * @public
 * @enum
 */
export const MetricView = {
  /**
   * v0.3.11: the `MetricDefinition` shape only, raw SQL metrics only. A metric of any other kind is not found, and a delete
   * leaves it.
   */
  METRICS: "metrics",
  /**
   * Accepted as `models`.
   */
  MODEL: "model",
  /**
   * Every kind of metric, as `Metric` only.
   */
  MODELS: "models",
} as const;
/**
 * @public
 */
export type MetricView = (typeof MetricView)[keyof typeof MetricView];

/**
 * @public
 * @enum
 */
export const EvaluateFilterOp = {
  /**
   * Equal.
   */
  EQ: "eq",
  /**
   * Greater than.
   */
  GT: "gt",
  /**
   * Greater than or equal.
   */
  GTE: "gte",
  /**
   * Less than.
   */
  LT: "lt",
  /**
   * Less than or equal.
   */
  LTE: "lte",
  /**
   * Not equal.
   */
  NE: "ne",
} as const;
/**
 * @public
 */
export type EvaluateFilterOp = (typeof EvaluateFilterOp)[keyof typeof EvaluateFilterOp];

/**
 * @public
 * @enum
 */
export const EvaluateFilterOperator = {
  /**
   * Equal to any of the values.
   */
  EQUALS: "equals",
  /**
   * Greater than the one value.
   */
  GT: "gt",
  /**
   * Greater than or equal to the one value.
   */
  GTE: "gte",
  /**
   * Less than the one value.
   */
  LT: "lt",
  /**
   * Less than or equal to the one value.
   */
  LTE: "lte",
  /**
   * Equal to none of the values.
   */
  NOT_EQUALS: "notEquals",
} as const;
/**
 * @public
 */
export type EvaluateFilterOperator = (typeof EvaluateFilterOperator)[keyof typeof EvaluateFilterOperator];

/**
 * @public
 * @enum
 */
export const TimeGrain = {
  /**
   * Daily granularity.
   */
  DAY: "DAY",
  /**
   * Monthly granularity.
   */
  MONTH: "MONTH",
  /**
   * Quarterly granularity.
   */
  QUARTER: "QUARTER",
  /**
   * Weekly granularity.
   */
  WEEK: "WEEK",
  /**
   * Yearly granularity.
   */
  YEAR: "YEAR",
} as const;
/**
 * @public
 */
export type TimeGrain = (typeof TimeGrain)[keyof typeof TimeGrain];

/**
 * @public
 * @enum
 */
export const EvaluateRead = {
  /**
   * Count the selected members.
   */
  COUNT: "count",
  /**
   * List the selected members.
   */
  MEMBERS: "members",
} as const;
/**
 * @public
 */
export type EvaluateRead = (typeof EvaluateRead)[keyof typeof EvaluateRead];

/**
 * @public
 * @enum
 */
export const EvaluateSegmentLogic = {
  /**
   * A member must be in every segment.
   */
  AND: "AND",
  /**
   * A member must be in at least one segment.
   */
  OR: "OR",
} as const;
/**
 * @public
 */
export type EvaluateSegmentLogic = (typeof EvaluateSegmentLogic)[keyof typeof EvaluateSegmentLogic];

/**
 * @public
 * @enum
 */
export const CompiledQueryLanguage = {
  /**
   * SPARQL, run on the entity's graph source.
   */
  SPARQL: "SPARQL",
  /**
   * SQL, run on the entity's SQL data source.
   */
  SQL: "SQL",
} as const;
/**
 * @public
 */
export type CompiledQueryLanguage = (typeof CompiledQueryLanguage)[keyof typeof CompiledQueryLanguage];

/**
 * @public
 * @enum
 */
export const EvaluateStatus = {
  /**
   * The call was answered.
   */
  OK: "ok",
  /**
   * The call was refused with a typed code.
   */
  REFUSED: "refused",
} as const;
/**
 * @public
 */
export type EvaluateStatus = (typeof EvaluateStatus)[keyof typeof EvaluateStatus];

/**
 * @public
 * @enum
 */
export const SqlDialect = {
  /**
   * Databricks SQL dialect.
   */
  DATABRICKS: "DATABRICKS",
  /**
   * MySQL SQL dialect.
   */
  MYSQL: "MYSQL",
  /**
   * PostgreSQL SQL dialect.
   */
  POSTGRESQL: "POSTGRESQL",
  /**
   * Amazon Redshift SQL dialect.
   */
  REDSHIFT: "REDSHIFT",
  /**
   * Snowflake SQL dialect.
   */
  SNOWFLAKE: "SNOWFLAKE",
  /**
   * Trino SQL dialect.
   */
  TRINO: "TRINO",
} as const;
/**
 * @public
 */
export type SqlDialect = (typeof SqlDialect)[keyof typeof SqlDialect];

/**
 * @public
 * @enum
 */
export const JoinRelationship = {
  /**
   * Many members share one joined row (a lookup); does not fan.
   */
  MANY_TO_ONE: "MANY_TO_ONE",
  /**
   * Many joined rows per member; fans the member row out.
   */
  ONE_TO_MANY: "ONE_TO_MANY",
  /**
   * One joined row per member.
   */
  ONE_TO_ONE: "ONE_TO_ONE",
} as const;
/**
 * @public
 */
export type JoinRelationship = (typeof JoinRelationship)[keyof typeof JoinRelationship];

/**
 * @public
 * @enum
 */
export const FilterOp = {
  /**
   * Equal to.
   */
  EQ: "EQ",
  /**
   * Greater than.
   */
  GT: "GT",
  /**
   * Greater than or equal to.
   */
  GTE: "GTE",
  /**
   * Less than.
   */
  LT: "LT",
  /**
   * Less than or equal to.
   */
  LTE: "LTE",
  /**
   * Not equal to.
   */
  NE: "NE",
} as const;
/**
 * @public
 */
export type FilterOp = (typeof FilterOp)[keyof typeof FilterOp];

/**
 * @public
 * @enum
 */
export const MeasureAgg = {
  /**
   * Average of a numeric column.
   */
  AVG: "AVG",
  /**
   * Count of distinct members.
   */
  COUNT: "COUNT",
  /**
   * Maximum of a column.
   */
  MAX: "MAX",
  /**
   * Minimum of a column.
   */
  MIN: "MIN",
  /**
   * Sum of a numeric column.
   */
  SUM: "SUM",
} as const;
/**
 * @public
 */
export type MeasureAgg = (typeof MeasureAgg)[keyof typeof MeasureAgg];

/**
 * @public
 * @enum
 */
export const ParamType = {
  /**
   * A graph entity resolved from the A-Box.
   */
  ENTITY: "ENTITY",
  /**
   * One of a fixed set of allowed values.
   */
  ENUM: "ENUM",
  /**
   * Numeric value, optionally bounded by minimum/maximum.
   */
  NUMBER: "NUMBER",
  /**
   * A relative or absolute time window.
   */
  TIME_WINDOW: "TIME_WINDOW",
} as const;
/**
 * @public
 */
export type ParamType = (typeof ParamType)[keyof typeof ParamType];

/**
 * @public
 * @enum
 */
export const MetricKind = {
  /**
   * One aggregate over a dataset's field.
   */
  AGGREGATE: "aggregate",
  /**
   * A fragment: parameters, joins, filters and measures over one table of one source.
   */
  FRAGMENT: "fragment",
  /**
   * SQL dialect statements or one SPARQL query, run as written.
   */
  RAW: "raw",
} as const;
/**
 * @public
 */
export type MetricKind = (typeof MetricKind)[keyof typeof MetricKind];

/**
 * @public
 * @enum
 */
export const WarningSeverity = {
  /**
   * Blocking issue: the metric is rejected at create/update. This includes
   * SQL accepted by neither the persistence gate nor serve-time firewall,
   * an unapproved source, and a provably absent declared source table.
   */
  ERROR: "ERROR",
  /**
   * Informational, non-blocking notice.
   */
  INFO: "INFO",
  /**
   * Warning-level issue; non-fatal but should be reviewed.
   */
  WARNING: "WARNING",
} as const;
/**
 * @public
 */
export type WarningSeverity = (typeof WarningSeverity)[keyof typeof WarningSeverity];

/**
 * @public
 * @enum
 */
export const MetricDocumentFormat = {
  /**
   * Graph definitions with source binding by name and preserved foreign extensions.
   */
  COA_NATIVE: "coa-native",
  /**
   * Raw governed documents bound to one registered source, with optional replacement.
   */
  GOVERNED_DOCUMENTS: "governed-documents",
  /**
   * SQL and fragment metric records admitted through CreateMetric.
   */
  METRIC_RECORDS: "metric-records",
  /**
   * OSI 1.0 through the existing synchronous or asynchronous import and export.
   */
  OSI: "osi",
  /**
   * Apache Ossie 0.2 definitions, with their conversion and loss reports.
   */
  OSSIE: "ossie",
} as const;
/**
 * @public
 */
export type MetricDocumentFormat = (typeof MetricDocumentFormat)[keyof typeof MetricDocumentFormat];

/**
 * @public
 * @enum
 */
export const ExportFormat = {
  INLINE: "inline",
  S3: "s3",
} as const;
/**
 * @public
 */
export type ExportFormat = (typeof ExportFormat)[keyof typeof ExportFormat];

/**
 * @public
 * @enum
 */
export const GovernedObjectKind = {
  /**
   * A dataset: a table of a data source, with its fields.
   */
  DATASET: "dataset",
  /**
   * An entity: the thing a namespace counts and segments, keyed by a dataset.
   */
  ENTITY: "entity",
  /**
   * A governed metric.
   */
  METRIC: "metric",
  /**
   * A relationship between two datasets.
   */
  RELATIONSHIP: "relationship",
  /**
   * A segment: a governed set of an entity's members (a SPARQL metric in the console).
   */
  SEGMENT: "segment",
} as const;
/**
 * @public
 */
export type GovernedObjectKind = (typeof GovernedObjectKind)[keyof typeof GovernedObjectKind];

/**
 * @public
 * @enum
 */
export const ExportSerialization = {
  /**
   * JSON, the default.
   */
  JSON: "json",
  /**
   * YAML: the same document, which the matching import reads as it reads the JSON.
   */
  YAML: "yaml",
} as const;
/**
 * @public
 */
export type ExportSerialization = (typeof ExportSerialization)[keyof typeof ExportSerialization];

/**
 * @public
 * @enum
 */
export const ImportJobStatus = {
  COMPLETED: "COMPLETED",
  FAILED: "FAILED",
  IN_PROGRESS: "IN_PROGRESS",
} as const;
/**
 * @public
 */
export type ImportJobStatus = (typeof ImportJobStatus)[keyof typeof ImportJobStatus];

/**
 * @public
 * @enum
 */
export const SegmentAbsence = {
  /**
   * A member with no row or edge for the condition is not in the segment; a stored 0 or null
   * is never assumed.
   */
  NO_ROW_OR_EDGE: "no_row_or_edge",
} as const;
/**
 * @public
 */
export type SegmentAbsence = (typeof SegmentAbsence)[keyof typeof SegmentAbsence];

/**
 * @public
 * @enum
 */
export const SegmentComparisonOperator = {
  /**
   * Equal.
   */
  EQ: "=",
  /**
   * Greater than (the template default for a score threshold).
   */
  GT: ">",
  /**
   * Greater than or equal.
   */
  GTE: ">=",
  /**
   * Less than.
   */
  LT: "<",
  /**
   * Less than or equal.
   */
  LTE: "<=",
} as const;
/**
 * @public
 */
export type SegmentComparisonOperator = (typeof SegmentComparisonOperator)[keyof typeof SegmentComparisonOperator];

/**
 * @public
 * @enum
 */
export const SegmentParameterType = {
  /**
   * The IRI of a member of the parameter's entity class.
   */
  ENTITY: "entity",
  /**
   * One of the declared allowed values.
   */
  ENUM: "enum",
  /**
   * A decimal number, sent as a JSON number.
   */
  NUMBER: "number",
} as const;
/**
 * @public
 */
export type SegmentParameterType = (typeof SegmentParameterType)[keyof typeof SegmentParameterType];

/**
 * @public
 * @enum
 */
export const NamespaceStatus = {
  /**
   * The namespace is active and accepting reads and writes.
   */
  ACTIVE: "ACTIVE",
  /**
   * The namespace is archived and read-only; mutations are rejected.
   */
  ARCHIVED: "ARCHIVED",
  /**
   * The namespace and its resources have been fully deleted.
   */
  DELETED: "DELETED",
  /**
   * The deletion pipeline failed; the namespace may be partially deleted.
   */
  DELETE_FAILED: "DELETE_FAILED",
  /**
   * Deletion pipeline is running (async cleanup of child resources in
   * progress). Set immediately when DELETE /namespaces/{id} is accepted;
   * cleared to DELETED on success or DELETE_FAILED on error.
   */
  DELETING: "DELETING",
} as const;
/**
 * @public
 */
export type NamespaceStatus = (typeof NamespaceStatus)[keyof typeof NamespaceStatus];

/**
 * @public
 * @enum
 */
export const VkgHealthStatus = {
  /**
   * A task is running but its container health check is failing, so the
   * service cannot answer queries (e.g. the published R2RML/schema could not
   * be loaded). Distinct from UNAVAILABLE, which means no task is running.
   */
  DEGRADED: "DEGRADED",
  /**
   * Running and able to translate queries.
   */
  HEALTHY: "HEALTHY",
  /**
   * The service is starting up (deployment in progress); expected to become HEALTHY shortly.
   */
  PROVISIONING: "PROVISIONING",
  /**
   * The service exists but is not currently serving (no running task).
   */
  UNAVAILABLE: "UNAVAILABLE",
  /**
   * Not deployed yet, or the state could not be determined.
   */
  UNKNOWN: "UNKNOWN",
} as const;
/**
 * @public
 */
export type VkgHealthStatus = (typeof VkgHealthStatus)[keyof typeof VkgHealthStatus];

/**
 * @public
 * @enum
 */
export const IngestJobState = {
  /**
   * The ingest job finished successfully.
   */
  COMPLETED: "completed",
  /**
   * Ingest finished writing; waiting for the just-written embeddings to
   * become searchable in the (eventually-consistent) vector index before
   * the job is reported COMPLETED.
   */
  EMBEDDINGS_SYNC: "embeddings_sync",
  /**
   * The ingest job failed.
   */
  FAILED: "failed",
  /**
   * The ingest job is queued and has not started yet.
   */
  PENDING: "pending",
  /**
   * The ingest job is currently running.
   */
  RUNNING: "running",
} as const;
/**
 * @public
 */
export type IngestJobState = (typeof IngestJobState)[keyof typeof IngestJobState];

/**
 * @public
 * @enum
 */
export const OntologyDeploymentStatus = {
  /**
   * Every deploy step completed.
   */
  DEPLOYED: "DEPLOYED",
  /**
   * The deployment is running.
   */
  DEPLOYING: "DEPLOYING",
  /**
   * A deploy step failed; see `partial` and `error`.
   */
  DEPLOY_FAILED: "DEPLOY_FAILED",
} as const;
/**
 * @public
 */
export type OntologyDeploymentStatus = (typeof OntologyDeploymentStatus)[keyof typeof OntologyDeploymentStatus];

/**
 * @public
 * @enum
 */
export const OntologyVersionStatus = {
  /**
   * The snapshot is complete. The version can be deployed unless it is at or below the namespace's
   * `resetAfterVersion`, which marks the versions of a deleted ontology as retired.
   */
  PUBLISHED: "PUBLISHED",
  /**
   * The version number is reserved and its snapshot is being written.
   */
  PUBLISHING: "PUBLISHING",
  /**
   * Publishing failed; the version number stays as a gap.
   */
  PUBLISH_FAILED: "PUBLISH_FAILED",
} as const;
/**
 * @public
 */
export type OntologyVersionStatus = (typeof OntologyVersionStatus)[keyof typeof OntologyVersionStatus];

/**
 * @public
 * @enum
 */
export const GraphVertexKind = {
  /**
   * An annotation property (metadata such as labels or comments).
   */
  ANNOTATION_PROPERTY: "annotation-property",
  /**
   * A blank (anonymous) node.
   */
  BLANK_NODE: "blank-node",
  /**
   * An OWL/RDFS class.
   */
  CLASS: "class",
  /**
   * A datatype property (relates individuals to literal values).
   */
  DATATYPE_PROPERTY: "datatype-property",
  /**
   * A literal value node.
   */
  LITERAL: "literal",
  /**
   * An object property (relates individuals to individuals).
   */
  OBJECT_PROPERTY: "object-property",
  /**
   * The ontology header node itself.
   */
  ONTOLOGY: "ontology",
  /**
   * A property of unspecified kind.
   */
  PROPERTY: "property",
  /**
   * A vertex whose kind could not be determined.
   */
  UNKNOWN: "unknown",
} as const;
/**
 * @public
 */
export type GraphVertexKind = (typeof GraphVertexKind)[keyof typeof GraphVertexKind];

/**
 * @public
 * @enum
 */
export const OntologyFileFormat = {
  /**
   * JSON-LD (file-extension spelling).
   */
  JSONLD: "jsonld",
  /**
   * JSON-LD.
   */
  JSON_LD: "json-ld",
  /**
   * OWL in RDF/XML.
   */
  OWL_XML: "owl-xml",
  /**
   * RDF/XML (media-type spelling).
   */
  RDF_PLUS_XML: "rdf+xml",
  /**
   * RDF/XML.
   */
  RDF_XML: "rdf-xml",
  /**
   * Turtle (file-extension spelling).
   */
  TTL: "ttl",
  /**
   * Turtle.
   */
  TURTLE: "turtle",
  /**
   * RDF/XML (short spelling).
   */
  XML: "xml",
} as const;
/**
 * @public
 */
export type OntologyFileFormat = (typeof OntologyFileFormat)[keyof typeof OntologyFileFormat];

/**
 * @public
 * @enum
 */
export const OntologyType = {
  /**
   * A foundational (upper / reference) ontology.
   */
  FOUNDATIONAL: "foundational",
  /**
   * An ontology induced from data sources (e.g. tables).
   */
  INDUCED: "induced",
  /**
   * An ontology created manually by a user.
   */
  USER_CREATED: "user_created",
  /**
   * An ontology file a user uploaded (the web app's upload flow).
   */
  USER_UPLOADED: "user_uploaded",
} as const;
/**
 * @public
 */
export type OntologyType = (typeof OntologyType)[keyof typeof OntologyType];

/**
 * @public
 * @enum
 */
export const ProposalStatus = {
  /**
   * The accept published the proposal as version ``publishedVersion``; deploying that version is a
   * separate step (see ``autoDeployStatus``).
   */
  ACCEPTED: "accepted",
  /**
   * In-flight state: a worker is publishing the accepted proposal as the namespace's next ontology version.
   */
  ACCEPTING: "accepting",
  /**
   * An accept ran but its publish failed; ``acceptError`` gives the reason. Terminal for that
   * attempt, but the proposal stays re-acceptable: a failed publish leaves serving untouched, so
   * re-submitting ``AcceptProposal`` after fixing the cause publishes again.
   */
  ACCEPT_FAILED: "accept_failed",
  /**
   * The proposal was cancelled.
   */
  CANCELLED: "cancelled",
  /**
   * In-flight state of the accept pipeline before ontology versions, no longer entered: it waited
   * for the embeddings that accept wrote to become searchable. A proposal still in it counts as an
   * accept in progress.
   */
  EMBEDDINGS_SYNC: "embeddings_sync",
  /**
   * Induction or acceptance failed.
   */
  FAILED: "failed",
  /**
   * First in-flight state: induction triggered, a worker is building the ontology.
   */
  INDUCING: "inducing",
  /**
   * The ontology finished building and the proposal awaits review.
   */
  PENDING: "pending",
  /**
   * The proposal was rejected by a reviewer.
   */
  REJECTED: "rejected",
  /**
   * The proposal's Turtle/R2RML content was revised by the user.
   */
  UPDATED: "updated",
} as const;
/**
 * @public
 */
export type ProposalStatus = (typeof ProposalStatus)[keyof typeof ProposalStatus];

/**
 * @public
 * @enum
 */
export const RuleKind = {
  /**
   * A cross-field rule: spans several properties or derives a value
   * (SHACL-AF sh:sparql / sh:rule). Compiles into rules_shacl.ttl.
   */
  CROSS_FIELD: "cross_field",
  /**
   * A value rule: one property of a class (required, datatype, range,
   * pattern, allowed values). Compiles into constraints_shacl.ttl.
   */
  VALUE: "value",
} as const;
/**
 * @public
 */
export type RuleKind = (typeof RuleKind)[keyof typeof RuleKind];

/**
 * @public
 * @enum
 */
export const RuleStatus = {
  /**
   * Reviewed + enabled by a human; published to the SHACL artifact.
   */
  ACTIVE: "active",
  /**
   * Reviewed + disabled; retained but not published.
   */
  DISABLED: "disabled",
  /**
   * Awaiting human review (INFERRED / IMPORTED land here). Not published.
   */
  PENDING_REVIEW: "pending_review",
} as const;
/**
 * @public
 */
export type RuleStatus = (typeof RuleStatus)[keyof typeof RuleStatus];

/**
 * @public
 * @enum
 */
export const RuleSource = {
  /**
   * Discovered from a database constraint during induction.
   */
  DB_CONSTRAINT: "db_constraint",
  /**
   * Generated from an imported file (pending human review).
   */
  IMPORTED: "imported",
  /**
   * Inferred by the LLM from the namespace ontology (pending human review).
   */
  LLM_INFERRED: "llm_inferred",
  /**
   * Authored manually by a steward.
   */
  USER_ADDED: "user_added",
} as const;
/**
 * @public
 */
export type RuleSource = (typeof RuleSource)[keyof typeof RuleSource];

/**
 * @public
 * @enum
 */
export const IncludeMode = {
  /**
   * Synonym for `report`.
   */
  FULL: "full",
  /**
   * Return the full induction report including every entry in `report.matches`.
   * May exceed the 6MB response cap on large inductions — intended for
   * debugging, not for polling.
   */
  REPORT: "report",
} as const;
/**
 * @public
 */
export type IncludeMode = (typeof IncludeMode)[keyof typeof IncludeMode];

/**
 * @public
 * @enum
 */
export const MatchType = {
  /**
   * An ambiguous match requiring review.
   */
  AMBIGUOUS: "ambiguous",
  /**
   * An exact match to an existing concept.
   */
  EXACT: "exact",
  /**
   * A high-confidence match to an existing concept.
   */
  HIGH_CONFIDENCE: "high_confidence",
  /**
   * No match found — a novel concept was created.
   */
  NOVEL: "novel",
} as const;
/**
 * @public
 */
export type MatchType = (typeof MatchType)[keyof typeof MatchType];

/**
 * @public
 * @enum
 */
export const InductionSourceType = {
  /**
   * A document-to-table bridge run (`bridge_to_tables` strategy) over an
   * accepted ontology. Its result is a pending proposal (or none on a dry
   * run); `bridgeReport.proposalId` names it.
   */
  BRIDGE: "BRIDGE",
  /**
   * A structured (table-to-ontology) induction run.
   */
  STRUCTURED: "STRUCTURED",
  /**
   * An unstructured (knowledge-graph-to-ontology) induction run.
   */
  UNSTRUCTURED: "UNSTRUCTURED",
} as const;
/**
 * @public
 */
export type InductionSourceType = (typeof InductionSourceType)[keyof typeof InductionSourceType];

/**
 * @public
 * @enum
 */
export const InductionJobStatus = {
  /**
   * Unstructured stage: applying induction rules.
   */
  APPLYING_RULES: "applying_rules",
  /**
   * Building the induced ontology.
   */
  BUILDING_ONTOLOGY: "building_ontology",
  /**
   * The induction job finished successfully.
   */
  COMPLETED: "completed",
  /**
   * Unstructured stage: running entailment/reasoning.
   */
  ENTAILMENT: "entailment",
  /**
   * The induction job failed.
   */
  FAILED: "failed",
  /**
   * Fetching data source metadata (schema, constraints, relationships).
   */
  FETCHING_METADATA: "fetching_metadata",
  /**
   * Unstructured stage: generating concept descriptions.
   */
  GENERATING_DESCRIPTIONS: "generating_descriptions",
  /**
   * Generating embeddings for matching.
   */
  GENERATING_EMBEDDINGS: "generating_embeddings",
  /**
   * Loading the existing ontologies to ground against.
   */
  LOADING_GROUNDING_ONTOLOGIES: "loading_grounding_ontologies",
  /**
   * Matching induced concepts against grounding ontologies.
   */
  MATCHING: "matching",
  /**
   * The job is queued and has not started.
   */
  PENDING: "pending",
  /**
   * Unstructured stage: querying the Neptune knowledge graph.
   */
  QUERYING_NEPTUNE: "querying_neptune",
  /**
   * Unstructured stage: resolving concept IRIs.
   */
  RESOLVING_IRIS: "resolving_iris",
  /**
   * Bridge job (`bridge_to_tables` strategy) in progress. The current step
   * is in the job's `progress` field. A bridge job goes
   * pending → running → completed | failed.
   */
  RUNNING: "running",
  /**
   * Unstructured stage: sampling graph data.
   */
  SAMPLING: "sampling",
  /**
   * Unstructured stage: serializing the induced ontology.
   */
  SERIALIZING: "serializing",
  /**
   * Persisting the induced ontology and proposal.
   */
  STORING: "storing",
} as const;
/**
 * @public
 */
export type InductionJobStatus = (typeof InductionJobStatus)[keyof typeof InductionJobStatus];

/**
 * @public
 * @enum
 */
export const ProposalValidationSeverity = {
  /**
   * An error-level finding.
   */
  ERROR: "error",
  /**
   * An informational finding.
   */
  INFO: "info",
  /**
   * A warning-level finding.
   */
  WARNING: "warning",
} as const;
/**
 * @public
 */
export type ProposalValidationSeverity = (typeof ProposalValidationSeverity)[keyof typeof ProposalValidationSeverity];

/**
 * @public
 * @enum
 */
export const ProposalValidationTier = {
  /**
   * Tier 1: the core validators. Their findings do not block acceptance; the value
   * keeps its earlier name.
   */
  TIER1_BLOCKING: "tier1_blocking",
  /**
   * Tier 2: scoring validators (findings contribute to a quality score).
   */
  TIER2_SCORING: "tier2_scoring",
  /**
   * Tier 3: review validators (findings surfaced for human review).
   */
  TIER3_REVIEW: "tier3_review",
} as const;
/**
 * @public
 */
export type ProposalValidationTier = (typeof ProposalValidationTier)[keyof typeof ProposalValidationTier];

/**
 * @public
 * @enum
 */
export const ProposalValidationJobStatus = {
  /**
   * The validation job finished successfully.
   */
  COMPLETED: "completed",
  /**
   * The validation job failed.
   */
  FAILED: "failed",
  /**
   * The validation job is queued and has not started.
   */
  PENDING: "pending",
  /**
   * The validation job is running.
   */
  RUNNING: "running",
} as const;
/**
 * @public
 */
export type ProposalValidationJobStatus =
  (typeof ProposalValidationJobStatus)[keyof typeof ProposalValidationJobStatus];

/**
 * @public
 * @enum
 */
export const GroundingMode = {
  /**
   * Default — always defers to the LLM reranker for domain verification.
   */
  ENHANCED: "ENHANCED",
  /**
   * Grounding disabled — induced classes are never aligned to existing ontologies.
   */
  NONE: "NONE",
  /**
   * Auto-grounds exact-name matches against existing ontologies.
   */
  STANDARD: "STANDARD",
} as const;
/**
 * @public
 */
export type GroundingMode = (typeof GroundingMode)[keyof typeof GroundingMode];

/**
 * @public
 * @enum
 */
export const InductionStrategy = {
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
  BRIDGE_TO_TABLES: "bridge_to_tables",
  /**
   * The RIGOR ontology induction strategy. Available only for namespaces
   * whose language has the primary subtag `en`; any other namespace is
   * rejected with a validation error before a job starts.
   */
  RIGOR_ONTOLOGY: "rigor_ontology",
  /**
   * Structured strategy: induce an ontology directly from relational table schemas.
   */
  TABLE_TO_ONTOLOGY: "table_to_ontology",
  /**
   * Unstructured strategy: induce an ontology from a lexical knowledge graph.
   */
  UNSTRUCTURED_LEXICAL_GRAPH: "unstructured_lexical_graph",
} as const;
/**
 * @public
 */
export type InductionStrategy = (typeof InductionStrategy)[keyof typeof InductionStrategy];

/**
 * @public
 * @enum
 */
export const RoleScope = {
  /**
   * The role applies within a single namespace.
   */
  NAMESPACE: "NAMESPACE",
  /**
   * The role applies platform-wide, across all namespaces.
   */
  PLATFORM: "PLATFORM",
} as const;
/**
 * @public
 */
export type RoleScope = (typeof RoleScope)[keyof typeof RoleScope];

/**
 * @public
 * @enum
 */
export const SourceStatus = {
  /**
   * Async bulk approve worker failed; client may retry by calling
   * ApproveSource again (database sources only)
   */
  APPROVAL_FAILED: "APPROVAL_FAILED",
  /**
   * All tables reviewed and approved (database sources only)
   */
  APPROVED: "APPROVED",
  /**
   * Bulk approve in progress — async worker is writing DataZone revisions
   * (database sources only)
   */
  APPROVING: "APPROVING",
  /**
   * Processing completed successfully (document sources)
   */
  COMPLETED: "COMPLETED",
  /**
   * Fully deleted
   */
  DELETED: "DELETED",
  /**
   * Deletion failed
   */
  DELETE_FAILED: "DELETE_FAILED",
  /**
   * Deletion in progress
   */
  DELETING: "DELETING",
  /**
   * AI metadata enrichment in progress (database sources only)
   */
  ENRICHING: "ENRICHING",
  /**
   * Enrichment complete, awaiting human review (database sources only)
   */
  PENDING_REVIEW: "PENDING_REVIEW",
  /**
   * Source registered, pipeline not yet started
   */
  REGISTERED: "REGISTERED",
  /**
   * Bulk reject completed — the source and all its tables/columns are
   * rejected. Terminal: no further review transitions are allowed; the
   * steward must re-onboard a new source (database sources only)
   */
  REJECTED: "REJECTED",
  /**
   * Bulk reject in progress — async worker is writing DataZone revisions
   * (database sources only)
   */
  REJECTING: "REJECTING",
  /**
   * Async bulk reject worker failed; client may retry by calling
   * RejectSource again (database sources only)
   */
  REJECTION_FAILED: "REJECTION_FAILED",
  /**
   * A re-scan of an already-APPROVED source detected changes that are
   * awaiting steward review. Distinct from PENDING_REVIEW (initial
   * enrichment) so the UI can show "approved source, N changes to review"
   * and so downstream consumers that gate on APPROVED treat the source as
   * not-currently-approved while its drift is under review. On approve the
   * source returns to APPROVED; on reject it returns to APPROVED unchanged.
   * (database sources only)
   */
  RESCAN_REVIEW: "RESCAN_REVIEW",
  /**
   * Pipeline is running (schema discovery or document ingestion)
   */
  SCANNING: "SCANNING",
  /**
   * LLM entity extraction in progress (document sources only)
   */
  SCANNING_ENTITY_EXTRACTION: "SCANNING_ENTITY_EXTRACTION",
  /**
   * Knowledge graph build in progress (document sources only)
   */
  SCANNING_KG_BUILD: "SCANNING_KG_BUILD",
  /**
   * Processing failed
   */
  SCAN_FAILED: "SCAN_FAILED",
  /**
   * The ingestion was stopped and the stopped run's data was verified
   * removed. Data from earlier completed runs is kept (document sources
   * only).
   */
  SCAN_STOPPED: "SCAN_STOPPED",
  /**
   * A stop was accepted and the stopped run's data is being removed.
   * Answers keep coming from the last completed run. Rescan and delete wait
   * until the stop ends (document sources only).
   */
  STOPPING: "STOPPING",
  /**
   * The stopped run's data could not be removed. Answers keep coming from
   * the last completed run. Stop again to retry the removal, or delete the
   * source (document sources only).
   */
  STOP_FAILED: "STOP_FAILED",
} as const;
/**
 * @public
 */
export type SourceStatus = (typeof SourceStatus)[keyof typeof SourceStatus];

/**
 * @public
 * @enum
 */
export const GlueExecutionEngine = {
  /**
   * Execute via Amazon Athena (default).
   */
  ATHENA: "ATHENA",
  /**
   * Execute via Amazon Redshift Serverless `awsdatacatalog` auto-mount.
   */
  REDSHIFT: "REDSHIFT",
} as const;
/**
 * @public
 */
export type GlueExecutionEngine = (typeof GlueExecutionEngine)[keyof typeof GlueExecutionEngine];

/**
 * @public
 * @enum
 */
export const DatabaseEngine = {
  /**
   * MySQL database engine.
   */
  MYSQL: "MYSQL",
  /**
   * Oracle database engine.
   */
  ORACLE: "ORACLE",
  /**
   * PostgreSQL database engine.
   */
  POSTGRESQL: "POSTGRESQL",
  /**
   * Amazon Redshift database engine.
   */
  REDSHIFT: "REDSHIFT",
  /**
   * Snowflake database engine.
   */
  SNOWFLAKE: "SNOWFLAKE",
  /**
   * Microsoft SQL Server database engine.
   */
  SQLSERVER: "SQLSERVER",
} as const;
/**
 * @public
 */
export type DatabaseEngine = (typeof DatabaseEngine)[keyof typeof DatabaseEngine];

/**
 * @public
 * @enum
 */
export const SparqlAuthMode = {
  /**
   * AWS Signature V4 with the caller's IAM role. No credential secret.
   */
  SIGV4: "sigv4",
} as const;
/**
 * @public
 */
export type SparqlAuthMode = (typeof SparqlAuthMode)[keyof typeof SparqlAuthMode];

/**
 * @public
 * @enum
 */
export const SparqlStore = {
  /**
   * Amazon Neptune (SPARQL 1.1 over HTTPS, SigV4/IAM auth).
   */
  NEPTUNE: "neptune",
} as const;
/**
 * @public
 */
export type SparqlStore = (typeof SparqlStore)[keyof typeof SparqlStore];

/**
 * @public
 * @enum
 */
export const ExtractionMode = {
  /**
   * Extract documents in a single continuous pass.
   */
  CONTINUOUS: "continuous",
  /**
   * Extract documents as separated units.
   */
  SEPARATED: "separated",
} as const;
/**
 * @public
 */
export type ExtractionMode = (typeof ExtractionMode)[keyof typeof ExtractionMode];

/**
 * @public
 * @enum
 */
export const OntologyAuthority = {
  /**
   * Adopt the ontology's names for the terms it declares; keep facts it does
   * not cover. The default when an ontology is selected.
   */
  ALIGN: "align",
  /**
   * Additionally drop facts that do not conform to the ontology — unknown
   * entity/relationship types, or values failing a declared datatype,
   * domain or range.
   */
  STRICT: "strict",
} as const;
/**
 * @public
 */
export type OntologyAuthority = (typeof OntologyAuthority)[keyof typeof OntologyAuthority];

/**
 * @public
 * @enum
 */
export const PdfTextExtraction = {
  /**
   * Read the PDF's own text layer only. Cheapest; loses visual meaning.
   */
  EMBEDDED_TEXT: "embedded_text",
  /**
   * Render every page and interpret it with a multimodal LLM. Highest fidelity
   * for drawings and spec tables; billed per page.
   */
  VISION_LLM: "vision_llm",
} as const;
/**
 * @public
 */
export type PdfTextExtraction = (typeof PdfTextExtraction)[keyof typeof PdfTextExtraction];

/**
 * @public
 * @enum
 */
export const SourceType = {
  /**
   * A structured database source.
   */
  DATABASE: "DATABASE",
  /**
   * An unstructured documents source.
   */
  DOCUMENTS: "DOCUMENTS",
} as const;
/**
 * @public
 */
export type SourceType = (typeof SourceType)[keyof typeof SourceType];

/**
 * @public
 * @enum
 */
export const QueryEngine = {
  /**
   * Query via Amazon Athena — native Glue catalog, or a JDBC federated catalog.
   */
  ATHENA: "ATHENA",
  /**
   * Query the database directly over JDBC (no Athena).
   */
  JDBC: "JDBC",
  /**
   * Query Glue/Iceberg tables via Amazon Redshift Serverless using the
   * `awsdatacatalog` auto-mount (an alternative execution engine to Athena
   * for Glue-backed sources; opt-in per source via
   * GlueConfiguration.executionEngine).
   */
  REDSHIFT: "REDSHIFT",
} as const;
/**
 * @public
 */
export type QueryEngine = (typeof QueryEngine)[keyof typeof QueryEngine];

/**
 * @public
 * @enum
 */
export const PreprocessingIssueType = {
  /**
   * The file errored during preprocessing. Also covers a file that was
   * ingested with pages missing; the reason names those pages.
   */
  ERROR: "error",
  /**
   * The file was skipped during preprocessing or dropped by content screening.
   */
  SKIPPED: "skipped",
} as const;
/**
 * @public
 */
export type PreprocessingIssueType = (typeof PreprocessingIssueType)[keyof typeof PreprocessingIssueType];

/**
 * @public
 * @enum
 */
export const SourceSubType = {
  /**
   * Structured: customer-authored AWS Athena Query Federation SDK connector
   * (a Lambda in the customer's account), registered as a Lambda-backed
   * Athena data catalog and queried through Athena
   */
  CUSTOM_CONNECTOR: "CUSTOM_CONNECTOR",
  /**
   * Structured: a Databricks SQL Warehouse, reached through the connector
   * this service deploys and operates itself. Like CUSTOM_CONNECTOR it is a
   * Lambda-backed Athena data catalog, but the connector is ours rather than
   * the customer's: one Lambda per deployment serves every such source,
   * selecting each source's workspace and credential from the Athena catalog
   * name it is invoked under.
   */
  DATABRICKS_SQL_WAREHOUSE: "DATABRICKS_SQL_WAREHOUSE",
  /**
   * Structured: AWS Glue Data Catalog database
   */
  GLUE_DATABASE: "GLUE_DATABASE",
  /**
   * Structured: JDBC-connected relational database
   */
  JDBC_DATABASE: "JDBC_DATABASE",
  /**
   * Unstructured: direct file upload
   */
  LOCAL_UPLOAD: "LOCAL_UPLOAD",
  /**
   * Structured: an RDF graph store queried natively over SPARQL 1.1 (e.g.
   * Amazon Neptune). NL→SPARQL executes directly against the source endpoint;
   * no Glue catalog and no schema scan — the ontology is imported separately.
   * The engine is `SparqlConfiguration.store`, not a further sub-type.
   */
  RDF_SPARQL: "RDF_SPARQL",
  /**
   * Unstructured: S3 bucket prefix
   */
  S3: "S3",
} as const;
/**
 * @public
 */
export type SourceSubType = (typeof SourceSubType)[keyof typeof SourceSubType];

/**
 * @public
 * @enum
 */
export const SourceScanJobStatus = {
  /**
   * Scan job was cancelled.
   */
  CANCELLED: "CANCELLED",
  /**
   * Scan job completed successfully.
   */
  COMPLETED: "COMPLETED",
  /**
   * Scan job is discovering tables and schema.
   */
  DISCOVERING: "DISCOVERING",
  /**
   * Scan job is enriching metadata.
   */
  ENRICHING: "ENRICHING",
  /**
   * Scan job failed.
   */
  FAILED: "FAILED",
  /**
   * Scan job is running.
   */
  IN_PROGRESS: "IN_PROGRESS",
} as const;
/**
 * @public
 */
export type SourceScanJobStatus = (typeof SourceScanJobStatus)[keyof typeof SourceScanJobStatus];

/**
 * @public
 * @enum
 */
export const ReviewStatus = {
  /**
   * Reviewed and approved.
   */
  APPROVED: "APPROVED",
  /**
   * Awaiting steward review.
   */
  PENDING_REVIEW: "PENDING_REVIEW",
  /**
   * Reviewed and rejected.
   */
  REJECTED: "REJECTED",
} as const;
/**
 * @public
 */
export type ReviewStatus = (typeof ReviewStatus)[keyof typeof ReviewStatus];

/**
 * @public
 * @enum
 */
export const RescanChangeKind = {
  /**
   * Primary key or foreign keys.
   */
  CONSTRAINT: "CONSTRAINT",
  /**
   * Source-derived comment on the table or column.
   */
  DESCRIPTION: "DESCRIPTION",
  /**
   * Column distinct-value sample. Reserved: sampled values are data churn
   * rather than a schema change, so the diff does not emit this today. Kept
   * for a planned re-induction signal.
   */
  SAMPLED_VALUES: "SAMPLED_VALUES",
  /**
   * Physical shape: data type, nullability, partition flag, storage format,
   * location, or partition keys.
   */
  SCHEMA: "SCHEMA",
} as const;
/**
 * @public
 */
export type RescanChangeKind = (typeof RescanChangeKind)[keyof typeof RescanChangeKind];

/**
 * @public
 * @enum
 */
export const RescanColumnChangeStatus = {
  /**
   * Present in the fresh scan, absent from the last approved scan.
   */
  ADDED: "added",
  /**
   * Present in both, but one or more source-owned fields differ.
   */
  MODIFIED: "modified",
  /**
   * Present in the last approved scan, gone from the source. Deleted on
   * approve unless the steward keeps it.
   */
  REMOVED: "removed",
} as const;
/**
 * @public
 */
export type RescanColumnChangeStatus = (typeof RescanColumnChangeStatus)[keyof typeof RescanColumnChangeStatus];

/**
 * @public
 * @enum
 */
export const ReviewDecision = {
  /**
   * Approve the metadata.
   */
  APPROVED: "APPROVED",
  /**
   * Reject the metadata.
   */
  REJECTED: "REJECTED",
} as const;
/**
 * @public
 */
export type ReviewDecision = (typeof ReviewDecision)[keyof typeof ReviewDecision];

/**
 * @public
 * @enum
 */
export const ScanJobEventType = {
  /**
   * A steward approve/reject decision (including re-scan approve/reject).
   */
  REVIEW: "REVIEW",
  /**
   * A discovery/enrichment scan of the source.
   */
  SCAN: "SCAN",
} as const;
/**
 * @public
 */
export type ScanJobEventType = (typeof ScanJobEventType)[keyof typeof ScanJobEventType];

/**
 * @public
 * @enum
 */
export const ScanTrigger = {
  /**
   * Rescan fired by a matched upstream event rule.
   */
  EVENT: "EVENT",
  /**
   * First scan, run when the source was connected.
   */
  INITIAL: "INITIAL",
  /**
   * User-initiated rescan (UI or API).
   */
  MANUAL: "MANUAL",
  /**
   * Rescan fired by a configured recurring schedule.
   */
  SCHEDULED: "SCHEDULED",
} as const;
/**
 * @public
 */
export type ScanTrigger = (typeof ScanTrigger)[keyof typeof ScanTrigger];
