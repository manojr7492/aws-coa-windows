export const CitationSourceType = {
    DOC: "doc",
    SQL: "sql",
    SUB: "sub",
};
export const NamespaceRejectionCode = {
    UNKNOWN_NAMESPACE: "UNKNOWN_NAMESPACE",
};
export const TraversalDirection = {
    BOTH: "both",
    INCOMING: "incoming",
    OUTGOING: "outgoing",
};
export const DimensionOperator = {
    EQUALS: "=",
};
export const QueryMode = {
    AGENTIC: "agentic",
    DEEP_REASONING: "deep-reasoning",
    STANDARD: "standard",
};
export const QueryStrategy = {
    BEST: "best",
    DEEP_REASONING: "deep-reasoning",
    NL_TO_SPARQL: "nl_to_sparql",
    NL_TO_SQL: "nl_to_sql",
    NL_TO_SQL_FIRST: "nl_to_sql_first",
    ONTOP: "ontop",
    ONTOP_FIRST: "ontop_first",
};
export const FallbackReason = {
    TIER2_LOW_CONFIDENCE: "tier2_low_confidence",
};
export const QueryOutcomeCode = {
    NO_ANSWERING_SOURCE: "NO_ANSWERING_SOURCE",
    TASK_TIMEOUT: "TASK_TIMEOUT",
};
export const SqlSourceKind = {
    METRIC: "metric",
    NL_TO_SQL: "nl_to_sql",
    ONTOP: "ontop",
};
export const RejectionCode = {
    GIBBERISH: "GIBBERISH",
};
