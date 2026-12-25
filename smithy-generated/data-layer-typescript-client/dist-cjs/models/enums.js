"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RejectionCode = exports.SqlSourceKind = exports.QueryOutcomeCode = exports.FallbackReason = exports.QueryStrategy = exports.QueryMode = exports.DimensionOperator = exports.TraversalDirection = exports.NamespaceRejectionCode = exports.CitationSourceType = void 0;
exports.CitationSourceType = {
    DOC: "doc",
    SQL: "sql",
    SUB: "sub",
};
exports.NamespaceRejectionCode = {
    UNKNOWN_NAMESPACE: "UNKNOWN_NAMESPACE",
};
exports.TraversalDirection = {
    BOTH: "both",
    INCOMING: "incoming",
    OUTGOING: "outgoing",
};
exports.DimensionOperator = {
    EQUALS: "=",
};
exports.QueryMode = {
    AGENTIC: "agentic",
    DEEP_REASONING: "deep-reasoning",
    STANDARD: "standard",
};
exports.QueryStrategy = {
    BEST: "best",
    DEEP_REASONING: "deep-reasoning",
    NL_TO_SPARQL: "nl_to_sparql",
    NL_TO_SQL: "nl_to_sql",
    NL_TO_SQL_FIRST: "nl_to_sql_first",
    ONTOP: "ontop",
    ONTOP_FIRST: "ontop_first",
};
exports.FallbackReason = {
    TIER2_LOW_CONFIDENCE: "tier2_low_confidence",
};
exports.QueryOutcomeCode = {
    NO_ANSWERING_SOURCE: "NO_ANSWERING_SOURCE",
    TASK_TIMEOUT: "TASK_TIMEOUT",
};
exports.SqlSourceKind = {
    METRIC: "metric",
    NL_TO_SQL: "nl_to_sql",
    ONTOP: "ontop",
};
exports.RejectionCode = {
    GIBBERISH: "GIBBERISH",
};
