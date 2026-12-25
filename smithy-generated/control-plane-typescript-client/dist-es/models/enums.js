export const PrincipalType = {
    AGENT: "Agent",
    GROUP: "Group",
    USER: "User",
};
export const StudioConflictCode = {
    CHANGE_SET_NOT_PENDING: "ChangeSetNotPending",
    CHANGE_SET_STALE: "ChangeSetStale",
    CONVERSATION_FULL: "ConversationFull",
    DRAFT_CONFLICT: "DraftConflict",
    INVALID_CHANGE: "InvalidChange",
    NOTHING_TO_REBASE: "NothingToRebase",
    NOTHING_TO_REDO: "NothingToRedo",
    NOTHING_TO_UNDO: "NothingToUndo",
    PROPOSAL_NOT_EDITABLE: "ProposalNotEditable",
    REBASE_FAILED: "RebaseFailed",
    REBASE_REQUIRED: "RebaseRequired",
    STUDIO_CONFLICT: "StudioConflict",
    STUDIO_DRAFT_OPEN: "StudioDraftOpen",
    TOO_MANY_QUESTIONS: "TooManyQuestions",
    TURN_IN_PROGRESS: "TurnInProgress",
};
export const StudioChangeSetStatus = {
    APPLIED: "applied",
    DISCARDED: "discarded",
    PENDING: "pending",
};
export const StudioRenameKind = {
    MERGED: "merged",
    RENAMED: "renamed",
};
export const StudioFindingSeverity = {
    ERROR: "error",
    INFO: "info",
    WARNING: "warning",
};
export const StudioEdgeKind = {
    OBJECT_PROPERTY: "objectProperty",
    SUBCLASS_OF: "subClassOf",
};
export const StudioGraphMode = {
    FOCUS: "focus",
    FULL: "full",
};
export const StudioTermKind = {
    CLASS: "class",
    DATATYPE_PROPERTY: "datatypeProperty",
    OBJECT_PROPERTY: "objectProperty",
};
export const StudioMatchKind = {
    CLOSE: "close",
    EXACT: "exact",
};
export const StudioQueryLanguage = {
    CYPHER: "cypher",
    SPARQL: "sparql",
};
export const StudioQueryTarget = {
    DRAFT: "draft",
    LEXICAL: "lexical",
};
export const StudioChatEventType = {
    ANSWER: "answer",
    CHANGE_SET: "change_set",
    QUERY: "query",
    QUESTION_SUGGESTIONS: "question_suggestions",
    THINKING: "thinking",
    TOOL_CALL: "tool_call",
    TOOL_RESULT: "tool_result",
    TURN_ENDED: "turn_ended",
    USER_MESSAGE: "user_message",
};
export const StudioTurnStatus = {
    COMPLETED: "completed",
    FAILED: "failed",
    LIMITED: "limited",
    RUNNING: "running",
};
export const StudioChangeKind = {
    APPLY: "apply",
    OPEN: "open",
    REBASE: "rebase",
    REDO: "redo",
    UNDO: "undo",
};
export const StudioChangeSource = {
    AGENT: "agent",
    USER: "user",
};
export const StudioQueryCellType = {
    BNODE: "bnode",
    LITERAL: "literal",
    URI: "uri",
    VALUE: "value",
};
export const StudioQuestionStatus = {
    ANSWERABLE: "answerable",
    EXPRESSIBLE: "expressible",
    NOT_EXPRESSIBLE: "not_expressible",
};
export const StudioPreviewMark = {
    ADDED: "added",
    CHANGED: "changed",
    REMOVED: "removed",
};
export const MetricView = {
    METRICS: "metrics",
    MODEL: "model",
    MODELS: "models",
};
export const EvaluateFilterOp = {
    EQ: "eq",
    GT: "gt",
    GTE: "gte",
    LT: "lt",
    LTE: "lte",
    NE: "ne",
};
export const EvaluateFilterOperator = {
    EQUALS: "equals",
    GT: "gt",
    GTE: "gte",
    LT: "lt",
    LTE: "lte",
    NOT_EQUALS: "notEquals",
};
export const TimeGrain = {
    DAY: "DAY",
    MONTH: "MONTH",
    QUARTER: "QUARTER",
    WEEK: "WEEK",
    YEAR: "YEAR",
};
export const EvaluateRead = {
    COUNT: "count",
    MEMBERS: "members",
};
export const EvaluateSegmentLogic = {
    AND: "AND",
    OR: "OR",
};
export const CompiledQueryLanguage = {
    SPARQL: "SPARQL",
    SQL: "SQL",
};
export const EvaluateStatus = {
    OK: "ok",
    REFUSED: "refused",
};
export const SqlDialect = {
    DATABRICKS: "DATABRICKS",
    MYSQL: "MYSQL",
    POSTGRESQL: "POSTGRESQL",
    REDSHIFT: "REDSHIFT",
    SNOWFLAKE: "SNOWFLAKE",
    TRINO: "TRINO",
};
export const JoinRelationship = {
    MANY_TO_ONE: "MANY_TO_ONE",
    ONE_TO_MANY: "ONE_TO_MANY",
    ONE_TO_ONE: "ONE_TO_ONE",
};
export const FilterOp = {
    EQ: "EQ",
    GT: "GT",
    GTE: "GTE",
    LT: "LT",
    LTE: "LTE",
    NE: "NE",
};
export const MeasureAgg = {
    AVG: "AVG",
    COUNT: "COUNT",
    MAX: "MAX",
    MIN: "MIN",
    SUM: "SUM",
};
export const ParamType = {
    ENTITY: "ENTITY",
    ENUM: "ENUM",
    NUMBER: "NUMBER",
    TIME_WINDOW: "TIME_WINDOW",
};
export const MetricKind = {
    AGGREGATE: "aggregate",
    FRAGMENT: "fragment",
    RAW: "raw",
};
export const WarningSeverity = {
    ERROR: "ERROR",
    INFO: "INFO",
    WARNING: "WARNING",
};
export const MetricDocumentFormat = {
    COA_NATIVE: "coa-native",
    GOVERNED_DOCUMENTS: "governed-documents",
    METRIC_RECORDS: "metric-records",
    OSI: "osi",
    OSSIE: "ossie",
};
export const ExportFormat = {
    INLINE: "inline",
    S3: "s3",
};
export const GovernedObjectKind = {
    DATASET: "dataset",
    ENTITY: "entity",
    METRIC: "metric",
    RELATIONSHIP: "relationship",
    SEGMENT: "segment",
};
export const ExportSerialization = {
    JSON: "json",
    YAML: "yaml",
};
export const ImportJobStatus = {
    COMPLETED: "COMPLETED",
    FAILED: "FAILED",
    IN_PROGRESS: "IN_PROGRESS",
};
export const SegmentAbsence = {
    NO_ROW_OR_EDGE: "no_row_or_edge",
};
export const SegmentComparisonOperator = {
    EQ: "=",
    GT: ">",
    GTE: ">=",
    LT: "<",
    LTE: "<=",
};
export const SegmentParameterType = {
    ENTITY: "entity",
    ENUM: "enum",
    NUMBER: "number",
};
export const NamespaceStatus = {
    ACTIVE: "ACTIVE",
    ARCHIVED: "ARCHIVED",
    DELETED: "DELETED",
    DELETE_FAILED: "DELETE_FAILED",
    DELETING: "DELETING",
};
export const VkgHealthStatus = {
    DEGRADED: "DEGRADED",
    HEALTHY: "HEALTHY",
    PROVISIONING: "PROVISIONING",
    UNAVAILABLE: "UNAVAILABLE",
    UNKNOWN: "UNKNOWN",
};
export const IngestJobState = {
    COMPLETED: "completed",
    EMBEDDINGS_SYNC: "embeddings_sync",
    FAILED: "failed",
    PENDING: "pending",
    RUNNING: "running",
};
export const OntologyDeploymentStatus = {
    DEPLOYED: "DEPLOYED",
    DEPLOYING: "DEPLOYING",
    DEPLOY_FAILED: "DEPLOY_FAILED",
};
export const OntologyVersionStatus = {
    PUBLISHED: "PUBLISHED",
    PUBLISHING: "PUBLISHING",
    PUBLISH_FAILED: "PUBLISH_FAILED",
};
export const GraphVertexKind = {
    ANNOTATION_PROPERTY: "annotation-property",
    BLANK_NODE: "blank-node",
    CLASS: "class",
    DATATYPE_PROPERTY: "datatype-property",
    LITERAL: "literal",
    OBJECT_PROPERTY: "object-property",
    ONTOLOGY: "ontology",
    PROPERTY: "property",
    UNKNOWN: "unknown",
};
export const OntologyFileFormat = {
    JSONLD: "jsonld",
    JSON_LD: "json-ld",
    OWL_XML: "owl-xml",
    RDF_PLUS_XML: "rdf+xml",
    RDF_XML: "rdf-xml",
    TTL: "ttl",
    TURTLE: "turtle",
    XML: "xml",
};
export const OntologyType = {
    FOUNDATIONAL: "foundational",
    INDUCED: "induced",
    USER_CREATED: "user_created",
    USER_UPLOADED: "user_uploaded",
};
export const ProposalStatus = {
    ACCEPTED: "accepted",
    ACCEPTING: "accepting",
    ACCEPT_FAILED: "accept_failed",
    CANCELLED: "cancelled",
    EMBEDDINGS_SYNC: "embeddings_sync",
    FAILED: "failed",
    INDUCING: "inducing",
    PENDING: "pending",
    REJECTED: "rejected",
    UPDATED: "updated",
};
export const RuleKind = {
    CROSS_FIELD: "cross_field",
    VALUE: "value",
};
export const RuleStatus = {
    ACTIVE: "active",
    DISABLED: "disabled",
    PENDING_REVIEW: "pending_review",
};
export const RuleSource = {
    DB_CONSTRAINT: "db_constraint",
    IMPORTED: "imported",
    LLM_INFERRED: "llm_inferred",
    USER_ADDED: "user_added",
};
export const IncludeMode = {
    FULL: "full",
    REPORT: "report",
};
export const MatchType = {
    AMBIGUOUS: "ambiguous",
    EXACT: "exact",
    HIGH_CONFIDENCE: "high_confidence",
    NOVEL: "novel",
};
export const InductionSourceType = {
    BRIDGE: "BRIDGE",
    STRUCTURED: "STRUCTURED",
    UNSTRUCTURED: "UNSTRUCTURED",
};
export const InductionJobStatus = {
    APPLYING_RULES: "applying_rules",
    BUILDING_ONTOLOGY: "building_ontology",
    COMPLETED: "completed",
    ENTAILMENT: "entailment",
    FAILED: "failed",
    FETCHING_METADATA: "fetching_metadata",
    GENERATING_DESCRIPTIONS: "generating_descriptions",
    GENERATING_EMBEDDINGS: "generating_embeddings",
    LOADING_GROUNDING_ONTOLOGIES: "loading_grounding_ontologies",
    MATCHING: "matching",
    PENDING: "pending",
    QUERYING_NEPTUNE: "querying_neptune",
    RESOLVING_IRIS: "resolving_iris",
    RUNNING: "running",
    SAMPLING: "sampling",
    SERIALIZING: "serializing",
    STORING: "storing",
};
export const ProposalValidationSeverity = {
    ERROR: "error",
    INFO: "info",
    WARNING: "warning",
};
export const ProposalValidationTier = {
    TIER1_BLOCKING: "tier1_blocking",
    TIER2_SCORING: "tier2_scoring",
    TIER3_REVIEW: "tier3_review",
};
export const ProposalValidationJobStatus = {
    COMPLETED: "completed",
    FAILED: "failed",
    PENDING: "pending",
    RUNNING: "running",
};
export const GroundingMode = {
    ENHANCED: "ENHANCED",
    NONE: "NONE",
    STANDARD: "STANDARD",
};
export const InductionStrategy = {
    BRIDGE_TO_TABLES: "bridge_to_tables",
    RIGOR_ONTOLOGY: "rigor_ontology",
    TABLE_TO_ONTOLOGY: "table_to_ontology",
    UNSTRUCTURED_LEXICAL_GRAPH: "unstructured_lexical_graph",
};
export const RoleScope = {
    NAMESPACE: "NAMESPACE",
    PLATFORM: "PLATFORM",
};
export const SourceStatus = {
    APPROVAL_FAILED: "APPROVAL_FAILED",
    APPROVED: "APPROVED",
    APPROVING: "APPROVING",
    COMPLETED: "COMPLETED",
    DELETED: "DELETED",
    DELETE_FAILED: "DELETE_FAILED",
    DELETING: "DELETING",
    ENRICHING: "ENRICHING",
    PENDING_REVIEW: "PENDING_REVIEW",
    REGISTERED: "REGISTERED",
    REJECTED: "REJECTED",
    REJECTING: "REJECTING",
    REJECTION_FAILED: "REJECTION_FAILED",
    RESCAN_REVIEW: "RESCAN_REVIEW",
    SCANNING: "SCANNING",
    SCANNING_ENTITY_EXTRACTION: "SCANNING_ENTITY_EXTRACTION",
    SCANNING_KG_BUILD: "SCANNING_KG_BUILD",
    SCAN_FAILED: "SCAN_FAILED",
    SCAN_STOPPED: "SCAN_STOPPED",
    STOPPING: "STOPPING",
    STOP_FAILED: "STOP_FAILED",
};
export const GlueExecutionEngine = {
    ATHENA: "ATHENA",
    REDSHIFT: "REDSHIFT",
};
export const DatabaseEngine = {
    MYSQL: "MYSQL",
    ORACLE: "ORACLE",
    POSTGRESQL: "POSTGRESQL",
    REDSHIFT: "REDSHIFT",
    SNOWFLAKE: "SNOWFLAKE",
    SQLSERVER: "SQLSERVER",
};
export const SparqlAuthMode = {
    SIGV4: "sigv4",
};
export const SparqlStore = {
    NEPTUNE: "neptune",
};
export const ExtractionMode = {
    CONTINUOUS: "continuous",
    SEPARATED: "separated",
};
export const OntologyAuthority = {
    ALIGN: "align",
    STRICT: "strict",
};
export const PdfTextExtraction = {
    EMBEDDED_TEXT: "embedded_text",
    VISION_LLM: "vision_llm",
};
export const SourceType = {
    DATABASE: "DATABASE",
    DOCUMENTS: "DOCUMENTS",
};
export const QueryEngine = {
    ATHENA: "ATHENA",
    JDBC: "JDBC",
    REDSHIFT: "REDSHIFT",
};
export const PreprocessingIssueType = {
    ERROR: "error",
    SKIPPED: "skipped",
};
export const SourceSubType = {
    CUSTOM_CONNECTOR: "CUSTOM_CONNECTOR",
    DATABRICKS_SQL_WAREHOUSE: "DATABRICKS_SQL_WAREHOUSE",
    GLUE_DATABASE: "GLUE_DATABASE",
    JDBC_DATABASE: "JDBC_DATABASE",
    LOCAL_UPLOAD: "LOCAL_UPLOAD",
    RDF_SPARQL: "RDF_SPARQL",
    S3: "S3",
};
export const SourceScanJobStatus = {
    CANCELLED: "CANCELLED",
    COMPLETED: "COMPLETED",
    DISCOVERING: "DISCOVERING",
    ENRICHING: "ENRICHING",
    FAILED: "FAILED",
    IN_PROGRESS: "IN_PROGRESS",
};
export const ReviewStatus = {
    APPROVED: "APPROVED",
    PENDING_REVIEW: "PENDING_REVIEW",
    REJECTED: "REJECTED",
};
export const RescanChangeKind = {
    CONSTRAINT: "CONSTRAINT",
    DESCRIPTION: "DESCRIPTION",
    SAMPLED_VALUES: "SAMPLED_VALUES",
    SCHEMA: "SCHEMA",
};
export const RescanColumnChangeStatus = {
    ADDED: "added",
    MODIFIED: "modified",
    REMOVED: "removed",
};
export const ReviewDecision = {
    APPROVED: "APPROVED",
    REJECTED: "REJECTED",
};
export const ScanJobEventType = {
    REVIEW: "REVIEW",
    SCAN: "SCAN",
};
export const ScanTrigger = {
    EVENT: "EVENT",
    INITIAL: "INITIAL",
    MANUAL: "MANUAL",
    SCHEDULED: "SCHEDULED",
};
