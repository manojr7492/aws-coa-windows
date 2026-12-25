// smithy-typescript generated code
/**
 * @public
 * @enum
 */
export const CitationSourceType = {
  /**
   * A document passage in `supportingContent`.
   */
  DOC: "doc",
  /**
   * A source query in `sqlSources`.
   */
  SQL: "sql",
  /**
   * A sub-answer in `subAnswers`.
   */
  SUB: "sub",
} as const;
/**
 * @public
 */
export type CitationSourceType = (typeof CitationSourceType)[keyof typeof CitationSourceType];

/**
 * @public
 * @enum
 */
export const NamespaceRejectionCode = {
  /**
   * The namespace does not exist or is not visible to the caller.
   */
  UNKNOWN_NAMESPACE: "UNKNOWN_NAMESPACE",
} as const;
/**
 * @public
 */
export type NamespaceRejectionCode = (typeof NamespaceRejectionCode)[keyof typeof NamespaceRejectionCode];

/**
 * @public
 * @enum
 */
export const TraversalDirection = {
  /**
   * Follow relationships in both directions.
   */
  BOTH: "both",
  /**
   * Follow relationships pointing toward the start entity.
   */
  INCOMING: "incoming",
  /**
   * Follow relationships pointing away from the start entity.
   */
  OUTGOING: "outgoing",
} as const;
/**
 * @public
 */
export type TraversalDirection = (typeof TraversalDirection)[keyof typeof TraversalDirection];

/**
 * @public
 * @enum
 */
export const DimensionOperator = {
  /**
   * Match rows whose dimension equals the value.
   */
  EQUALS: "=",
} as const;
/**
 * @public
 */
export type DimensionOperator = (typeof DimensionOperator)[keyof typeof DimensionOperator];

/**
 * @public
 * @enum
 */
export const QueryMode = {
  /**
   * Deprecated pre-rename spelling of `deep-reasoning`; still accepted.
   */
  AGENTIC: "agentic",
  /**
   * Multi-step reasoning loop. Higher recall, much slower (p50 ~90s).
   */
  DEEP_REASONING: "deep-reasoning",
  /**
   * Single-shot retrieval and synthesis.
   */
  STANDARD: "standard",
} as const;
/**
 * @public
 */
export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode];

/**
 * @public
 * @enum
 */
export const QueryStrategy = {
  /**
   * Run Ontop and NL→SQL in parallel; return the higher-confidence answer.
   */
  BEST: "best",
  /**
   * The bounded tool-use agent only. Opt-in; never reached as a fallback.
   */
  DEEP_REASONING: "deep-reasoning",
  /**
   * Native graph strategy only — NL→SPARQL executed directly against the
   * matched RDF_SPARQL source's endpoint (no VKG, no SQL). Auto-selected for
   * namespaces with a graph source; never a fallback for a SQL-only namespace.
   */
  NL_TO_SPARQL: "nl_to_sparql",
  /**
   * NL→SQL only. No Ontop fallback.
   */
  NL_TO_SQL: "nl_to_sql",
  /**
   * NL→SQL first, falling back to Ontop. The serve default.
   */
  NL_TO_SQL_FIRST: "nl_to_sql_first",
  /**
   * Ontop only — the R2RML/VKG semantic path. No NL→SQL fallback.
   */
  ONTOP: "ontop",
  /**
   * Ontop first, falling back to NL→SQL.
   */
  ONTOP_FIRST: "ontop_first",
} as const;
/**
 * @public
 */
export type QueryStrategy = (typeof QueryStrategy)[keyof typeof QueryStrategy];

/**
 * @public
 * @enum
 */
export const FallbackReason = {
  /**
   * The result's confidence was below the Tier-2 confidence threshold
   * (`TIER2_CONFIDENCE_FLOOR`, default 0.3), so a later tier or mode answered.
   */
  TIER2_LOW_CONFIDENCE: "tier2_low_confidence",
} as const;
/**
 * @public
 */
export type FallbackReason = (typeof FallbackReason)[keyof typeof FallbackReason];

/**
 * @public
 * @enum
 */
export const QueryOutcomeCode = {
  /**
   * No tier the question needs can run in the namespace.
   */
  NO_ANSWERING_SOURCE: "NO_ANSWERING_SOURCE",
  /**
   * A multi-step task ran out of time before any sub-question finished.
   */
  TASK_TIMEOUT: "TASK_TIMEOUT",
} as const;
/**
 * @public
 */
export type QueryOutcomeCode = (typeof QueryOutcomeCode)[keyof typeof QueryOutcomeCode];

/**
 * @public
 * @enum
 */
export const SqlSourceKind = {
  /**
   * A governed metric resolved by Tier 1.
   */
  METRIC: "metric",
  /**
   * SQL written by Tier 2's NL→SQL strategy.
   */
  NL_TO_SQL: "nl_to_sql",
  /**
   * SPARQL answered through Ontop.
   */
  ONTOP: "ontop",
} as const;
/**
 * @public
 */
export type SqlSourceKind = (typeof SqlSourceKind)[keyof typeof SqlSourceKind];

/**
 * @public
 * @enum
 */
export const RejectionCode = {
  /**
   * The question is not readable text in any language.
   */
  GIBBERISH: "GIBBERISH",
} as const;
/**
 * @public
 */
export type RejectionCode = (typeof RejectionCode)[keyof typeof RejectionCode];
