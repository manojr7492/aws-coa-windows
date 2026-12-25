"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProposalStatus = exports.OntologyType = exports.OntologyFileFormat = exports.GraphVertexKind = exports.OntologyVersionStatus = exports.OntologyDeploymentStatus = exports.IngestJobState = exports.VkgHealthStatus = exports.NamespaceStatus = exports.SegmentParameterType = exports.SegmentComparisonOperator = exports.SegmentAbsence = exports.ImportJobStatus = exports.ExportSerialization = exports.GovernedObjectKind = exports.ExportFormat = exports.MetricDocumentFormat = exports.WarningSeverity = exports.MetricKind = exports.ParamType = exports.MeasureAgg = exports.FilterOp = exports.JoinRelationship = exports.SqlDialect = exports.EvaluateStatus = exports.CompiledQueryLanguage = exports.EvaluateSegmentLogic = exports.EvaluateRead = exports.TimeGrain = exports.EvaluateFilterOperator = exports.EvaluateFilterOp = exports.MetricView = exports.StudioPreviewMark = exports.StudioQuestionStatus = exports.StudioQueryCellType = exports.StudioChangeSource = exports.StudioChangeKind = exports.StudioTurnStatus = exports.StudioChatEventType = exports.StudioQueryTarget = exports.StudioQueryLanguage = exports.StudioMatchKind = exports.StudioTermKind = exports.StudioGraphMode = exports.StudioEdgeKind = exports.StudioFindingSeverity = exports.StudioRenameKind = exports.StudioChangeSetStatus = exports.StudioConflictCode = exports.PrincipalType = void 0;
exports.ScanTrigger = exports.ScanJobEventType = exports.ReviewDecision = exports.RescanColumnChangeStatus = exports.RescanChangeKind = exports.ReviewStatus = exports.SourceScanJobStatus = exports.SourceSubType = exports.PreprocessingIssueType = exports.QueryEngine = exports.SourceType = exports.PdfTextExtraction = exports.OntologyAuthority = exports.ExtractionMode = exports.SparqlStore = exports.SparqlAuthMode = exports.DatabaseEngine = exports.GlueExecutionEngine = exports.SourceStatus = exports.RoleScope = exports.InductionStrategy = exports.GroundingMode = exports.ProposalValidationJobStatus = exports.ProposalValidationTier = exports.ProposalValidationSeverity = exports.InductionJobStatus = exports.InductionSourceType = exports.MatchType = exports.IncludeMode = exports.RuleSource = exports.RuleStatus = exports.RuleKind = void 0;
exports.PrincipalType = {
    AGENT: "Agent",
    GROUP: "Group",
    USER: "User",
};
exports.StudioConflictCode = {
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
exports.StudioChangeSetStatus = {
    APPLIED: "applied",
    DISCARDED: "discarded",
    PENDING: "pending",
};
exports.StudioRenameKind = {
    MERGED: "merged",
    RENAMED: "renamed",
};
exports.StudioFindingSeverity = {
    ERROR: "error",
    INFO: "info",
    WARNING: "warning",
};
exports.StudioEdgeKind = {
    OBJECT_PROPERTY: "objectProperty",
    SUBCLASS_OF: "subClassOf",
};
exports.StudioGraphMode = {
    FOCUS: "focus",
    FULL: "full",
};
exports.StudioTermKind = {
    CLASS: "class",
    DATATYPE_PROPERTY: "datatypeProperty",
    OBJECT_PROPERTY: "objectProperty",
};
exports.StudioMatchKind = {
    CLOSE: "close",
    EXACT: "exact",
};
exports.StudioQueryLanguage = {
    CYPHER: "cypher",
    SPARQL: "sparql",
};
exports.StudioQueryTarget = {
    DRAFT: "draft",
    LEXICAL: "lexical",
};
exports.StudioChatEventType = {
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
exports.StudioTurnStatus = {
    COMPLETED: "completed",
    FAILED: "failed",
    LIMITED: "limited",
    RUNNING: "running",
};
exports.StudioChangeKind = {
    APPLY: "apply",
    OPEN: "open",
    REBASE: "rebase",
    REDO: "redo",
    UNDO: "undo",
};
exports.StudioChangeSource = {
    AGENT: "agent",
    USER: "user",
};
exports.StudioQueryCellType = {
    BNODE: "bnode",
    LITERAL: "literal",
    URI: "uri",
    VALUE: "value",
};
exports.StudioQuestionStatus = {
    ANSWERABLE: "answerable",
    EXPRESSIBLE: "expressible",
    NOT_EXPRESSIBLE: "not_expressible",
};
exports.StudioPreviewMark = {
    ADDED: "added",
    CHANGED: "changed",
    REMOVED: "removed",
};
exports.MetricView = {
    METRICS: "metrics",
    MODEL: "model",
    MODELS: "models",
};
exports.EvaluateFilterOp = {
    EQ: "eq",
    GT: "gt",
    GTE: "gte",
    LT: "lt",
    LTE: "lte",
    NE: "ne",
};
exports.EvaluateFilterOperator = {
    EQUALS: "equals",
    GT: "gt",
    GTE: "gte",
    LT: "lt",
    LTE: "lte",
    NOT_EQUALS: "notEquals",
};
exports.TimeGrain = {
    DAY: "DAY",
    MONTH: "MONTH",
    QUARTER: "QUARTER",
    WEEK: "WEEK",
    YEAR: "YEAR",
};
exports.EvaluateRead = {
    COUNT: "count",
    MEMBERS: "members",
};
exports.EvaluateSegmentLogic = {
    AND: "AND",
    OR: "OR",
};
exports.CompiledQueryLanguage = {
    SPARQL: "SPARQL",
    SQL: "SQL",
};
exports.EvaluateStatus = {
    OK: "ok",
    REFUSED: "refused",
};
exports.SqlDialect = {
    DATABRICKS: "DATABRICKS",
    MYSQL: "MYSQL",
    POSTGRESQL: "POSTGRESQL",
    REDSHIFT: "REDSHIFT",
    SNOWFLAKE: "SNOWFLAKE",
    TRINO: "TRINO",
};
exports.JoinRelationship = {
    MANY_TO_ONE: "MANY_TO_ONE",
    ONE_TO_MANY: "ONE_TO_MANY",
    ONE_TO_ONE: "ONE_TO_ONE",
};
exports.FilterOp = {
    EQ: "EQ",
    GT: "GT",
    GTE: "GTE",
    LT: "LT",
    LTE: "LTE",
    NE: "NE",
};
exports.MeasureAgg = {
    AVG: "AVG",
    COUNT: "COUNT",
    MAX: "MAX",
    MIN: "MIN",
    SUM: "SUM",
};
exports.ParamType = {
    ENTITY: "ENTITY",
    ENUM: "ENUM",
    NUMBER: "NUMBER",
    TIME_WINDOW: "TIME_WINDOW",
};
exports.MetricKind = {
    AGGREGATE: "aggregate",
    FRAGMENT: "fragment",
    RAW: "raw",
};
exports.WarningSeverity = {
    ERROR: "ERROR",
    INFO: "INFO",
    WARNING: "WARNING",
};
exports.MetricDocumentFormat = {
    COA_NATIVE: "coa-native",
    GOVERNED_DOCUMENTS: "governed-documents",
    METRIC_RECORDS: "metric-records",
    OSI: "osi",
    OSSIE: "ossie",
};
exports.ExportFormat = {
    INLINE: "inline",
    S3: "s3",
};
exports.GovernedObjectKind = {
    DATASET: "dataset",
    ENTITY: "entity",
    METRIC: "metric",
    RELATIONSHIP: "relationship",
    SEGMENT: "segment",
};
exports.ExportSerialization = {
    JSON: "json",
    YAML: "yaml",
};
exports.ImportJobStatus = {
    COMPLETED: "COMPLETED",
    FAILED: "FAILED",
    IN_PROGRESS: "IN_PROGRESS",
};
exports.SegmentAbsence = {
    NO_ROW_OR_EDGE: "no_row_or_edge",
};
exports.SegmentComparisonOperator = {
    EQ: "=",
    GT: ">",
    GTE: ">=",
    LT: "<",
    LTE: "<=",
};
exports.SegmentParameterType = {
    ENTITY: "entity",
    ENUM: "enum",
    NUMBER: "number",
};
exports.NamespaceStatus = {
    ACTIVE: "ACTIVE",
    ARCHIVED: "ARCHIVED",
    DELETED: "DELETED",
    DELETE_FAILED: "DELETE_FAILED",
    DELETING: "DELETING",
};
exports.VkgHealthStatus = {
    DEGRADED: "DEGRADED",
    HEALTHY: "HEALTHY",
    PROVISIONING: "PROVISIONING",
    UNAVAILABLE: "UNAVAILABLE",
    UNKNOWN: "UNKNOWN",
};
exports.IngestJobState = {
    COMPLETED: "completed",
    EMBEDDINGS_SYNC: "embeddings_sync",
    FAILED: "failed",
    PENDING: "pending",
    RUNNING: "running",
};
exports.OntologyDeploymentStatus = {
    DEPLOYED: "DEPLOYED",
    DEPLOYING: "DEPLOYING",
    DEPLOY_FAILED: "DEPLOY_FAILED",
};
exports.OntologyVersionStatus = {
    PUBLISHED: "PUBLISHED",
    PUBLISHING: "PUBLISHING",
    PUBLISH_FAILED: "PUBLISH_FAILED",
};
exports.GraphVertexKind = {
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
exports.OntologyFileFormat = {
    JSONLD: "jsonld",
    JSON_LD: "json-ld",
    OWL_XML: "owl-xml",
    RDF_PLUS_XML: "rdf+xml",
    RDF_XML: "rdf-xml",
    TTL: "ttl",
    TURTLE: "turtle",
    XML: "xml",
};
exports.OntologyType = {
    FOUNDATIONAL: "foundational",
    INDUCED: "induced",
    USER_CREATED: "user_created",
    USER_UPLOADED: "user_uploaded",
};
exports.ProposalStatus = {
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
exports.RuleKind = {
    CROSS_FIELD: "cross_field",
    VALUE: "value",
};
exports.RuleStatus = {
    ACTIVE: "active",
    DISABLED: "disabled",
    PENDING_REVIEW: "pending_review",
};
exports.RuleSource = {
    DB_CONSTRAINT: "db_constraint",
    IMPORTED: "imported",
    LLM_INFERRED: "llm_inferred",
    USER_ADDED: "user_added",
};
exports.IncludeMode = {
    FULL: "full",
    REPORT: "report",
};
exports.MatchType = {
    AMBIGUOUS: "ambiguous",
    EXACT: "exact",
    HIGH_CONFIDENCE: "high_confidence",
    NOVEL: "novel",
};
exports.InductionSourceType = {
    BRIDGE: "BRIDGE",
    STRUCTURED: "STRUCTURED",
    UNSTRUCTURED: "UNSTRUCTURED",
};
exports.InductionJobStatus = {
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
exports.ProposalValidationSeverity = {
    ERROR: "error",
    INFO: "info",
    WARNING: "warning",
};
exports.ProposalValidationTier = {
    TIER1_BLOCKING: "tier1_blocking",
    TIER2_SCORING: "tier2_scoring",
    TIER3_REVIEW: "tier3_review",
};
exports.ProposalValidationJobStatus = {
    COMPLETED: "completed",
    FAILED: "failed",
    PENDING: "pending",
    RUNNING: "running",
};
exports.GroundingMode = {
    ENHANCED: "ENHANCED",
    NONE: "NONE",
    STANDARD: "STANDARD",
};
exports.InductionStrategy = {
    BRIDGE_TO_TABLES: "bridge_to_tables",
    RIGOR_ONTOLOGY: "rigor_ontology",
    TABLE_TO_ONTOLOGY: "table_to_ontology",
    UNSTRUCTURED_LEXICAL_GRAPH: "unstructured_lexical_graph",
};
exports.RoleScope = {
    NAMESPACE: "NAMESPACE",
    PLATFORM: "PLATFORM",
};
exports.SourceStatus = {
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
exports.GlueExecutionEngine = {
    ATHENA: "ATHENA",
    REDSHIFT: "REDSHIFT",
};
exports.DatabaseEngine = {
    MYSQL: "MYSQL",
    ORACLE: "ORACLE",
    POSTGRESQL: "POSTGRESQL",
    REDSHIFT: "REDSHIFT",
    SNOWFLAKE: "SNOWFLAKE",
    SQLSERVER: "SQLSERVER",
};
exports.SparqlAuthMode = {
    SIGV4: "sigv4",
};
exports.SparqlStore = {
    NEPTUNE: "neptune",
};
exports.ExtractionMode = {
    CONTINUOUS: "continuous",
    SEPARATED: "separated",
};
exports.OntologyAuthority = {
    ALIGN: "align",
    STRICT: "strict",
};
exports.PdfTextExtraction = {
    EMBEDDED_TEXT: "embedded_text",
    VISION_LLM: "vision_llm",
};
exports.SourceType = {
    DATABASE: "DATABASE",
    DOCUMENTS: "DOCUMENTS",
};
exports.QueryEngine = {
    ATHENA: "ATHENA",
    JDBC: "JDBC",
    REDSHIFT: "REDSHIFT",
};
exports.PreprocessingIssueType = {
    ERROR: "error",
    SKIPPED: "skipped",
};
exports.SourceSubType = {
    CUSTOM_CONNECTOR: "CUSTOM_CONNECTOR",
    DATABRICKS_SQL_WAREHOUSE: "DATABRICKS_SQL_WAREHOUSE",
    GLUE_DATABASE: "GLUE_DATABASE",
    JDBC_DATABASE: "JDBC_DATABASE",
    LOCAL_UPLOAD: "LOCAL_UPLOAD",
    RDF_SPARQL: "RDF_SPARQL",
    S3: "S3",
};
exports.SourceScanJobStatus = {
    CANCELLED: "CANCELLED",
    COMPLETED: "COMPLETED",
    DISCOVERING: "DISCOVERING",
    ENRICHING: "ENRICHING",
    FAILED: "FAILED",
    IN_PROGRESS: "IN_PROGRESS",
};
exports.ReviewStatus = {
    APPROVED: "APPROVED",
    PENDING_REVIEW: "PENDING_REVIEW",
    REJECTED: "REJECTED",
};
exports.RescanChangeKind = {
    CONSTRAINT: "CONSTRAINT",
    DESCRIPTION: "DESCRIPTION",
    SAMPLED_VALUES: "SAMPLED_VALUES",
    SCHEMA: "SCHEMA",
};
exports.RescanColumnChangeStatus = {
    ADDED: "added",
    MODIFIED: "modified",
    REMOVED: "removed",
};
exports.ReviewDecision = {
    APPROVED: "APPROVED",
    REJECTED: "REJECTED",
};
exports.ScanJobEventType = {
    REVIEW: "REVIEW",
    SCAN: "SCAN",
};
exports.ScanTrigger = {
    EVENT: "EVENT",
    INITIAL: "INITIAL",
    MANUAL: "MANUAL",
    SCHEDULED: "SCHEDULED",
};
