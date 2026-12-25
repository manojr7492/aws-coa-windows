/**
 * @public
 * @enum
 */
export declare const CitationSourceType: {
    /**
     * A document passage in `supportingContent`.
     */
    readonly DOC: "doc";
    /**
     * A source query in `sqlSources`.
     */
    readonly SQL: "sql";
    /**
     * A sub-answer in `subAnswers`.
     */
    readonly SUB: "sub";
};
/**
 * @public
 */
export type CitationSourceType = (typeof CitationSourceType)[keyof typeof CitationSourceType];
/**
 * @public
 * @enum
 */
export declare const NamespaceRejectionCode: {
    /**
     * The namespace does not exist or is not visible to the caller.
     */
    readonly UNKNOWN_NAMESPACE: "UNKNOWN_NAMESPACE";
};
/**
 * @public
 */
export type NamespaceRejectionCode = (typeof NamespaceRejectionCode)[keyof typeof NamespaceRejectionCode];
/**
 * @public
 * @enum
 */
export declare const TraversalDirection: {
    /**
     * Follow relationships in both directions.
     */
    readonly BOTH: "both";
    /**
     * Follow relationships pointing toward the start entity.
     */
    readonly INCOMING: "incoming";
    /**
     * Follow relationships pointing away from the start entity.
     */
    readonly OUTGOING: "outgoing";
};
/**
 * @public
 */
export type TraversalDirection = (typeof TraversalDirection)[keyof typeof TraversalDirection];
/**
 * @public
 * @enum
 */
export declare const DimensionOperator: {
    /**
     * Match rows whose dimension equals the value.
     */
    readonly EQUALS: "=";
};
/**
 * @public
 */
export type DimensionOperator = (typeof DimensionOperator)[keyof typeof DimensionOperator];
/**
 * @public
 * @enum
 */
export declare const QueryMode: {
    /**
     * Deprecated pre-rename spelling of `deep-reasoning`; still accepted.
     */
    readonly AGENTIC: "agentic";
    /**
     * Multi-step reasoning loop. Higher recall, much slower (p50 ~90s).
     */
    readonly DEEP_REASONING: "deep-reasoning";
    /**
     * Single-shot retrieval and synthesis.
     */
    readonly STANDARD: "standard";
};
/**
 * @public
 */
export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode];
/**
 * @public
 * @enum
 */
export declare const QueryStrategy: {
    /**
     * Run Ontop and NL→SQL in parallel; return the higher-confidence answer.
     */
    readonly BEST: "best";
    /**
     * The bounded tool-use agent only. Opt-in; never reached as a fallback.
     */
    readonly DEEP_REASONING: "deep-reasoning";
    /**
     * Native graph strategy only — NL→SPARQL executed directly against the
     * matched RDF_SPARQL source's endpoint (no VKG, no SQL). Auto-selected for
     * namespaces with a graph source; never a fallback for a SQL-only namespace.
     */
    readonly NL_TO_SPARQL: "nl_to_sparql";
    /**
     * NL→SQL only. No Ontop fallback.
     */
    readonly NL_TO_SQL: "nl_to_sql";
    /**
     * NL→SQL first, falling back to Ontop. The serve default.
     */
    readonly NL_TO_SQL_FIRST: "nl_to_sql_first";
    /**
     * Ontop only — the R2RML/VKG semantic path. No NL→SQL fallback.
     */
    readonly ONTOP: "ontop";
    /**
     * Ontop first, falling back to NL→SQL.
     */
    readonly ONTOP_FIRST: "ontop_first";
};
/**
 * @public
 */
export type QueryStrategy = (typeof QueryStrategy)[keyof typeof QueryStrategy];
/**
 * @public
 * @enum
 */
export declare const FallbackReason: {
    /**
     * The result's confidence was below the Tier-2 confidence threshold
     * (`TIER2_CONFIDENCE_FLOOR`, default 0.3), so a later tier or mode answered.
     */
    readonly TIER2_LOW_CONFIDENCE: "tier2_low_confidence";
};
/**
 * @public
 */
export type FallbackReason = (typeof FallbackReason)[keyof typeof FallbackReason];
/**
 * @public
 * @enum
 */
export declare const QueryOutcomeCode: {
    /**
     * No tier the question needs can run in the namespace.
     */
    readonly NO_ANSWERING_SOURCE: "NO_ANSWERING_SOURCE";
    /**
     * A multi-step task ran out of time before any sub-question finished.
     */
    readonly TASK_TIMEOUT: "TASK_TIMEOUT";
};
/**
 * @public
 */
export type QueryOutcomeCode = (typeof QueryOutcomeCode)[keyof typeof QueryOutcomeCode];
/**
 * @public
 * @enum
 */
export declare const SqlSourceKind: {
    /**
     * A governed metric resolved by Tier 1.
     */
    readonly METRIC: "metric";
    /**
     * SQL written by Tier 2's NL→SQL strategy.
     */
    readonly NL_TO_SQL: "nl_to_sql";
    /**
     * SPARQL answered through Ontop.
     */
    readonly ONTOP: "ontop";
};
/**
 * @public
 */
export type SqlSourceKind = (typeof SqlSourceKind)[keyof typeof SqlSourceKind];
/**
 * @public
 * @enum
 */
export declare const RejectionCode: {
    /**
     * The question is not readable text in any language.
     */
    readonly GIBBERISH: "GIBBERISH";
};
/**
 * @public
 */
export type RejectionCode = (typeof RejectionCode)[keyof typeof RejectionCode];
