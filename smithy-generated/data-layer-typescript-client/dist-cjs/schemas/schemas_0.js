"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TraceStep$ = exports.TaskPlan$ = exports.SupportingContent$ = exports.SubQuestion$ = exports.SubAnswer$ = exports.StructuredRow$ = exports.SqlSource$ = exports.SchemaProperty$ = exports.SchemaClass$ = exports.RunSparqlQueryOutput$ = exports.RunSparqlQueryInput$ = exports.Relationship$ = exports.QueryResult$ = exports.QueryOutput$ = exports.QueryInput$ = exports.LlmUsageMetrics$ = exports.LlmModelUsage$ = exports.KBSearchOutput$ = exports.KBSearchInput$ = exports.GraphTraverseOutput$ = exports.GraphTraverseInput$ = exports.GraphContext$ = exports.Entity$ = exports.DroppedResult$ = exports.DimensionFilter$ = exports.DescribeSchemaOutput$ = exports.DescribeSchemaInput$ = exports.ConformanceWarning$ = exports.ConfidenceScore$ = exports.ClarificationOption$ = exports.ClarificationAnswer$ = exports.Clarification$ = exports.Citation$ = exports.ValidationRefusal$ = exports.ValidationLoss$ = exports.errorTypeRegistries = exports.VKGExecutionError$ = exports.RateLimitExceededError$ = exports.QueryTranslationError$ = exports.QueryTimeoutError$ = exports.QueryRejectedError$ = exports.OntologyNotPublishedError$ = exports.NoResultError$ = exports.NamespaceNotFoundError$ = exports.DataSourceUnavailableError$ = exports.ValidationError$ = exports.ServiceUnavailableError$ = exports.InternalServerError$ = exports.AccessDeniedError$ = exports.DataLayerServiceServiceException$ = void 0;
exports.TranslateSPARQL$ = exports.RunSparqlQuery$ = exports.Query$ = exports.KBSearch$ = exports.GraphTraverse$ = exports.DescribeSchema$ = exports.TranslateSPARQLOutput$ = exports.TranslateSPARQLInput$ = void 0;
const _ADE = "AccessDeniedError";
const _C = "Citation";
const _CA = "ClarificationAnswer";
const _CD = "CustomerData";
const _CL = "CitationList";
const _CO = "ClarificationOption";
const _COL = "ClarificationOptionList";
const _CS = "ConfidenceScore";
const _CW = "ConformanceWarning";
const _CWL = "ConformanceWarningList";
const _Cl = "Clarification";
const _DF = "DimensionFilter";
const _DFL = "DimensionFilterList";
const _DR = "DroppedResult";
const _DS = "DescribeSchema";
const _DSI = "DescribeSchemaInput";
const _DSO = "DescribeSchemaOutput";
const _DSUE = "DataSourceUnavailableError";
const _E = "Entity";
const _EL = "EntityList";
const _GC = "GraphContext";
const _GT = "GraphTraverse";
const _GTI = "GraphTraverseInput";
const _GTO = "GraphTraverseOutput";
const _ISE = "InternalServerError";
const _KBS = "KBSearch";
const _KBSI = "KBSearchInput";
const _KBSO = "KBSearchOutput";
const _LMU = "LlmModelUsage";
const _LMUL = "LlmModelUsageList";
const _LUM = "LlmUsageMetrics";
const _NLQ = "NaturalLanguageQuery";
const _NNFE = "NamespaceNotFoundError";
const _NRE = "NoResultError";
const _ONPE = "OntologyNotPublishedError";
const _Q = "Query";
const _QI = "QueryInput";
const _QO = "QueryOutput";
const _QR = "QueryResult";
const _QRE = "QueryRejectedError";
const _QTE = "QueryTimeoutError";
const _QTEu = "QueryTranslationError";
const _R = "Relationship";
const _RL = "RelationshipList";
const _RLEE = "RateLimitExceededError";
const _RR = "ResultRow";
const _RRL = "ResultRowList";
const _RSQ = "RunSparqlQuery";
const _RSQI = "RunSparqlQueryInput";
const _RSQO = "RunSparqlQueryOutput";
const _SA = "SubAnswer";
const _SAL = "SubAnswerList";
const _SC = "SchemaClass";
const _SCL = "SchemaClassList";
const _SCLu = "SupportingContentList";
const _SCu = "SupportingContent";
const _SP = "SchemaProperty";
const _SPL = "SchemaPropertyList";
const _SQ = "SubQuestion";
const _SQL = "SubQuestionList";
const _SR = "StructuredRow";
const _SRL = "StructuredRowList";
const _SRR = "SparqlResultRow";
const _SRRL = "SparqlResultRowList";
const _SS = "SqlSource";
const _SSL = "SqlSourceList";
const _SUE = "ServiceUnavailableError";
const _TP = "TaskPlan";
const _TS = "TraceStep";
const _TSL = "TraceStepList";
const _TSPARQL = "TranslateSPARQL";
const _TSPARQLI = "TranslateSPARQLInput";
const _TSPARQLO = "TranslateSPARQLOutput";
const _VE = "ValidationError";
const _VKGEE = "VKGExecutionError";
const _VL = "ValidationLoss";
const _VLL = "ValidationLossList";
const _VR = "ValidationRefusal";
const _VRL = "ValidationRefusalList";
const _a = "answer";
const _aC = "allowClarification";
const _aCn = "answersClarification";
const _c = "client";
const _cI = "clarificationId";
const _cIh = "chunkId";
const _cW = "conformanceWarnings";
const _ch = "chunks";
const _ci = "citations";
const _cl = "classes";
const _cla = "clarification";
const _co = "code";
const _col = "columns";
const _com = "component";
const _comp = "complete";
const _con = "confidence";
const _d = "derived";
const _dM = "durationMs";
const _dO = "dependsOn";
const _dR = "droppedResult";
const _dS = "dataSources";
const _dSI = "dataSourceId";
const _dSe = "degradedSources";
const _de = "description";
const _det = "detail";
const _di = "direction";
const _dim = "dimensions";
const _e = "error";
const _eA = "entityAnnotations";
const _eF = "entityFilter";
const _eM = "executionMode";
const _eS = "executedSql";
const _eV = "explainViolations";
const _en = "entities";
const _ex = "execute";
const _f = "fallback";
const _fN = "focusNode";
const _fR = "fallbackReason";
const _fRC = "flaggedRowCount";
const _fRl = "flaggedRows";
const _gC = "graphContext";
const _h = "http";
const _hE = "httpError";
const _hQ = "httpQuery";
const _i = "id";
const _iDI = "includeDebugInfo";
const _iLU = "includeLlmUsage";
const _iP = "includeProperties";
const _iS = "includeSupporting";
const _iT = "inputTokens";
const _k = "kind";
const _l = "losses";
const _lM = "limitMs";
const _lU = "llmUsage";
const _la = "label";
const _m = "message";
const _mD = "maxDepth";
const _mI = "modelId";
const _mITPC = "maxInputTokensPerCall";
const _mR = "maxResults";
const _mS = "minScore";
const _mo = "mode";
const _n = "name";
const _nC = "nameCatalog";
const _nI = "namespaceId";
const _o = "object";
const _oC = "outcomeCode";
const _oT = "outputTokens";
const _oV = "ontologyVersion";
const _op = "options";
const _ope = "operator";
const _p = "path";
const _pC = "parentClass";
const _pG = "parallelGroup";
const _pL = "predicateLabel";
const _pM = "perModel";
const _pU = "predicateUri";
const _pa = "partial";
const _pr = "properties";
const _q = "question";
const _qEM = "queryEmbeddingModel";
const _qU = "queryUsed";
const _qu = "query";
const _r = "rule";
const _rAS = "retryAfterSeconds";
const _rC = "rejectionCode";
const _rCo = "rowCount";
const _rF = "relationshipFilter";
const _rI = "requestId";
const _rR = "resultRows";
const _rS = "relevanceScore";
const _ra = "rationale";
const _ran = "range";
const _re = "refusals";
const _rea = "reason";
const _rel = "relationships";
const _res = "result";
const _ro = "row";
const _row = "rows";
const _s = "smithy.ts.sdk.synthetic.com.amazon.semanticcontext.datalayer";
const _sA = "synthesizedAnswer";
const _sAu = "subAnswers";
const _sB = "shaclBlocking";
const _sC = "supportingContent";
const _sDI = "sourceDocumentId";
const _sDN = "sourceDocumentName";
const _sF = "sourceFilter";
const _sG = "sparqlGenerated";
const _sI = "sourceId";
const _sIe = "sessionId";
const _sQ = "subQuestions";
const _sQp = "sparqlQuery";
const _sR = "structuredRows";
const _sS = "sqlSources";
const _sSI = "sqlSourceId";
const _sT = "sourceType";
const _sU = "startUri";
const _sUo = "sourceUri";
const _sc = "score";
const _se = "server";
const _sh = "shape";
const _sp = "sparql";
const _spa = "sparse";
const _st = "strategy";
const _sta = "status";
const _ste = "step";
const _t = "tier";
const _tI = "taskId";
const _tK = "topK";
const _tM = "timeoutMs";
const _tO = "tierOverride";
const _tP = "taskPlan";
const _tU = "targetUri";
const _tUo = "toolUsed";
const _te = "text";
const _th = "threshold";
const _tr = "truncated";
const _tra = "trace";
const _ty = "type";
const _u = "uri";
const _v = "value";
const _va = "values";
const _wM = "wallMs";
const n0 = "com.amazon.semanticcontext.common";
const n1 = "com.amazon.semanticcontext.datalayer";
const schema_1 = require("@smithy/core/schema");
const DataLayerServiceServiceException_1 = require("../models/DataLayerServiceServiceException");
const errors_1 = require("../models/errors");
const _s_registry = schema_1.TypeRegistry.for(_s);
exports.DataLayerServiceServiceException$ = [-3, _s, "DataLayerServiceServiceException", 0, [], []];
_s_registry.registerError(exports.DataLayerServiceServiceException$, DataLayerServiceServiceException_1.DataLayerServiceServiceException);
const n0_registry = schema_1.TypeRegistry.for(n0);
const n1_registry = schema_1.TypeRegistry.for(n1);
exports.AccessDeniedError$ = [-3, n0, _ADE,
    { [_e]: _c, [_hE]: 403 },
    [_m],
    [0], 1
];
n0_registry.registerError(exports.AccessDeniedError$, errors_1.AccessDeniedError);
exports.InternalServerError$ = [-3, n0, _ISE,
    { [_e]: _se, [_hE]: 500 },
    [_m],
    [0], 1
];
n0_registry.registerError(exports.InternalServerError$, errors_1.InternalServerError);
exports.ServiceUnavailableError$ = [-3, n0, _SUE,
    { [_e]: _se, [_hE]: 503 },
    [_m],
    [0], 1
];
n0_registry.registerError(exports.ServiceUnavailableError$, errors_1.ServiceUnavailableError);
exports.ValidationError$ = [-3, n0, _VE,
    { [_e]: _c },
    [_m, _co, _p, _r, _l, _re],
    [0, 0, 0, 0, () => ValidationLossList, () => ValidationRefusalList], 1
];
n0_registry.registerError(exports.ValidationError$, errors_1.ValidationError);
exports.DataSourceUnavailableError$ = [-3, n1, _DSUE,
    { [_e]: _se, [_hE]: 502 },
    [_m, _dSI],
    [0, 0], 1
];
n1_registry.registerError(exports.DataSourceUnavailableError$, errors_1.DataSourceUnavailableError);
exports.NamespaceNotFoundError$ = [-3, n1, _NNFE,
    { [_e]: _c, [_hE]: 404 },
    [_m, _nI, _rC],
    [0, 0, 0], 1
];
n1_registry.registerError(exports.NamespaceNotFoundError$, errors_1.NamespaceNotFoundError);
exports.NoResultError$ = [-3, n1, _NRE,
    { [_e]: _c, [_hE]: 404 },
    [_m, _t],
    [0, 1], 1
];
n1_registry.registerError(exports.NoResultError$, errors_1.NoResultError);
exports.OntologyNotPublishedError$ = [-3, n1, _ONPE,
    { [_e]: _c, [_hE]: 409 },
    [_m, _nI],
    [0, 0], 1
];
n1_registry.registerError(exports.OntologyNotPublishedError$, errors_1.OntologyNotPublishedError);
exports.QueryRejectedError$ = [-3, n1, _QRE,
    { [_e]: _c, [_hE]: 400 },
    [_m, _rC],
    [0, 0], 2
];
n1_registry.registerError(exports.QueryRejectedError$, errors_1.QueryRejectedError);
exports.QueryTimeoutError$ = [-3, n1, _QTE,
    { [_e]: _se, [_hE]: 504 },
    [_m, _e, _lM],
    [0, 0, 1], 1
];
n1_registry.registerError(exports.QueryTimeoutError$, errors_1.QueryTimeoutError);
exports.QueryTranslationError$ = [-3, n1, _QTEu,
    { [_e]: _c, [_hE]: 400 },
    [_m],
    [0], 1
];
n1_registry.registerError(exports.QueryTranslationError$, errors_1.QueryTranslationError);
exports.RateLimitExceededError$ = [-3, n1, _RLEE,
    { [_e]: _c, [_hE]: 429 },
    [_m, _rAS],
    [0, 1], 1
];
n1_registry.registerError(exports.RateLimitExceededError$, errors_1.RateLimitExceededError);
exports.VKGExecutionError$ = [-3, n1, _VKGEE,
    { [_e]: _se, [_hE]: 502 },
    [_m],
    [0], 1
];
n1_registry.registerError(exports.VKGExecutionError$, errors_1.VKGExecutionError);
exports.errorTypeRegistries = [
    _s_registry,
    n0_registry,
    n1_registry,
];
var CustomerData = [0, n1, _CD, 8, 0];
var NaturalLanguageQuery = [0, n1, _NLQ, 8, 0];
exports.ValidationLoss$ = [3, n0, _VL,
    0,
    [_o, _p, _rea, _m],
    [0, 0, 0, 0], 4
];
exports.ValidationRefusal$ = [3, n0, _VR,
    0,
    [_p, _co, _m],
    [0, 0, 0], 3
];
exports.Citation$ = [3, n1, _C,
    0,
    [_sT, _sI],
    [0, 0], 2
];
exports.Clarification$ = [3, n1, _Cl,
    0,
    [_cI, _q, _op],
    [0, [() => CustomerData, 0], [() => ClarificationOptionList, 0]], 3
];
exports.ClarificationAnswer$ = [3, n1, _CA,
    0,
    [_i, _te],
    [0, [() => NaturalLanguageQuery, 0]], 1
];
exports.ClarificationOption$ = [3, n1, _CO,
    0,
    [_i, _la, _qu],
    [0, [() => CustomerData, 0], [() => CustomerData, 0]], 3
];
exports.ConfidenceScore$ = [3, n1, _CS,
    0,
    [_sc, _ra],
    [1, 0], 1
];
exports.ConformanceWarning$ = [3, n1, _CW,
    0,
    [_ro, _sh, _m, _com, _d, _fN, _r],
    [1, 0, 0, 0, 2, 0, 0], 3
];
exports.DescribeSchemaInput$ = [3, n1, _DSI,
    0,
    [_nI, _iP, _mR],
    [[0, 1], [2, { [_hQ]: _iP }], [1, { [_hQ]: _mR }]], 1
];
exports.DescribeSchemaOutput$ = [3, n1, _DSO,
    0,
    [_cl, _oV],
    [() => SchemaClassList, 0], 1
];
exports.DimensionFilter$ = [3, n1, _DF,
    0,
    [_n, _v, _ope],
    [0, [() => CustomerData, 0], 0], 2
];
exports.DroppedResult$ = [3, n1, _DR,
    0,
    [_t, _st, _con, _th, _rCo, _tr, _qU, _sG],
    [1, 0, 1, 1, 1, 2, [() => CustomerData, 0], [() => CustomerData, 0]]
];
exports.Entity$ = [3, n1, _E,
    0,
    [_u, _la, _ty, _pr],
    [0, 0, 0, 128 | 0], 2
];
exports.GraphContext$ = [3, n1, _GC,
    0,
    [_en, _rel],
    [() => EntityList, () => RelationshipList]
];
exports.GraphTraverseInput$ = [3, n1, _GTI,
    0,
    [_nI, _sU, _mD, _rF, _di, _mR],
    [[0, 1], 0, 1, 64 | 0, 0, 1], 2
];
exports.GraphTraverseOutput$ = [3, n1, _GTO,
    0,
    [_en, _rel, _tra],
    [() => EntityList, () => RelationshipList, () => TraceStepList], 3
];
exports.KBSearchInput$ = [3, n1, _KBSI,
    0,
    [_nI, _qu, _tK, _mS, _sF, _eF],
    [[0, 1], [() => NaturalLanguageQuery, 0], 1, 1, 64 | 0, 64 | 0], 2
];
exports.KBSearchOutput$ = [3, n1, _KBSO,
    0,
    [_ch, _tra, _qEM],
    [[() => SupportingContentList, 0], () => TraceStepList, 0], 2
];
exports.LlmModelUsage$ = [3, n1, _LMU,
    0,
    [_mI, _iT, _oT, _mITPC],
    [0, 1, 1, 1], 4
];
exports.LlmUsageMetrics$ = [3, n1, _LUM,
    0,
    [_iT, _oT, _pM, _comp],
    [1, 1, () => LlmModelUsageList, 2], 4
];
exports.QueryInput$ = [3, n1, _QI,
    0,
    [_nI, _qu, _ex, _tO, _mo, _aC, _aCn, _st, _dim, _tM, _iS, _iDI, _mR, _iLU, _nC, _sB, _eV],
    [[0, 1], [() => NaturalLanguageQuery, 0], 2, 1, 0, 2, [() => exports.ClarificationAnswer$, 0], 0, [() => DimensionFilterList, 0], 1, 2, 2, 1, 2, 2, 2, 2], 2
];
exports.QueryOutput$ = [3, n1, _QO,
    0,
    [_res, _rI, _sIe],
    [[() => exports.QueryResult$, 0], 0, 0], 1
];
exports.QueryResult$ = [3, n1, _QR,
    0,
    [_t, _con, _tra, _rR, _sA, _qU, _sG, _sC, _gC, _oV, _dS, _pa, _eM, _lU, _cla, _oC, _sR, _sS, _ci, _tP, _sAu, _dSe, _f, _fR, _dR],
    [1, () => exports.ConfidenceScore$, () => TraceStepList, [() => ResultRowList, 0], [() => CustomerData, 0], [() => CustomerData, 0], [() => CustomerData, 0], [() => SupportingContentList, 0], () => exports.GraphContext$, 0, 64 | 0, 2, 0, () => exports.LlmUsageMetrics$, [() => exports.Clarification$, 0], 0, [() => StructuredRowList, 0], [() => SqlSourceList, 0], () => CitationList, [() => exports.TaskPlan$, 0], [() => SubAnswerList, 0], 64 | 0, 2, 0, [() => exports.DroppedResult$, 0]], 3
];
exports.Relationship$ = [3, n1, _R,
    0,
    [_sUo, _pU, _tU, _pL],
    [0, 0, 0, 0], 3
];
exports.RunSparqlQueryInput$ = [3, n1, _RSQI,
    0,
    [_nI, _sp],
    [[0, 1], 0], 2
];
exports.RunSparqlQueryOutput$ = [3, n1, _RSQO,
    0,
    [_col, _row, _rCo, _tr, _eS],
    [64 | 0, [() => SparqlResultRowList, 0], 1, 2, 0], 4
];
exports.SchemaClass$ = [3, n1, _SC,
    0,
    [_u, _la, _de, _pr, _pC],
    [0, 0, 0, () => SchemaPropertyList, 0], 2
];
exports.SchemaProperty$ = [3, n1, _SP,
    0,
    [_u, _la, _ran, _de],
    [0, 0, 0, 0], 2
];
exports.SqlSource$ = [3, n1, _SS,
    0,
    [_i, _k, _qu, _dSI],
    [0, 0, [() => CustomerData, 0], 0], 2
];
exports.StructuredRow$ = [3, n1, _SR,
    0,
    [_va, _sSI],
    [[() => ResultRow, 0], 0], 2
];
exports.SubAnswer$ = [3, n1, _SA,
    0,
    [_i, _q, _a, _t, _eM, _ci, _pa],
    [0, [() => CustomerData, 0], [() => CustomerData, 0], 1, 0, () => CitationList, 2], 2
];
exports.SubQuestion$ = [3, n1, _SQ,
    0,
    [_i, _te, _dO],
    [0, [() => CustomerData, 0], 64 | 0], 2
];
exports.SupportingContent$ = [3, n1, _SCu,
    0,
    [_cIh, _te, _sDI, _sDN, _rS, _eA],
    [0, [() => CustomerData, 0], 0, 0, 1, 64 | 0], 2
];
exports.TaskPlan$ = [3, n1, _TP,
    0,
    [_tI, _sQ],
    [0, [() => SubQuestionList, 0]], 2
];
exports.TraceStep$ = [3, n1, _TS,
    0,
    [_ste, _sta, _dM, _det, _m, _tUo, _pG, _wM, _cW, _fRl, _fRC],
    [0, 0, 1, 0, 0, 0, 0, 1, () => ConformanceWarningList, 64 | 1, 1], 2
];
exports.TranslateSPARQLInput$ = [3, n1, _TSPARQLI,
    0,
    [_nI, _qu],
    [[0, 1], [() => NaturalLanguageQuery, 0]], 2
];
exports.TranslateSPARQLOutput$ = [3, n1, _TSPARQLO,
    0,
    [_sQp, _con, _tra, _oV],
    [0, () => exports.ConfidenceScore$, () => TraceStepList, 0], 3
];
var ValidationLossList = [1, n0, _VLL,
    0, () => exports.ValidationLoss$
];
var ValidationRefusalList = [1, n0, _VRL,
    0, () => exports.ValidationRefusal$
];
var CitationList = [1, n1, _CL,
    0, () => exports.Citation$
];
var ClarificationOptionList = [1, n1, _COL,
    0, [() => exports.ClarificationOption$,
        0]
];
var ConformanceWarningList = [1, n1, _CWL,
    0, () => exports.ConformanceWarning$
];
var DimensionFilterList = [1, n1, _DFL,
    0, [() => exports.DimensionFilter$,
        0]
];
var EntityList = [1, n1, _EL,
    0, () => exports.Entity$
];
var FilterValueList = 64 | 0;
var FlaggedRowList = 64 | 1;
var LlmModelUsageList = [1, n1, _LMUL,
    0, () => exports.LlmModelUsage$
];
var RelationshipList = [1, n1, _RL,
    0, () => exports.Relationship$
];
var ResultRowList = [1, n1, _RRL,
    0, [() => ResultRow,
        0]
];
var SchemaClassList = [1, n1, _SCL,
    0, () => exports.SchemaClass$
];
var SchemaPropertyList = [1, n1, _SPL,
    0, () => exports.SchemaProperty$
];
var SparqlResultRow = [1, n1, _SRR,
    { [_spa]: 1 }, 15
];
var SparqlResultRowList = [1, n1, _SRRL,
    0, [() => SparqlResultRow,
        0]
];
var SqlSourceList = [1, n1, _SSL,
    0, [() => exports.SqlSource$,
        0]
];
var StringList = 64 | 0;
var StructuredRowList = [1, n1, _SRL,
    0, [() => exports.StructuredRow$,
        0]
];
var SubAnswerList = [1, n1, _SAL,
    0, [() => exports.SubAnswer$,
        0]
];
var SubQuestionList = [1, n1, _SQL,
    0, [() => exports.SubQuestion$,
        0]
];
var SupportingContentList = [1, n1, _SCLu,
    0, [() => exports.SupportingContent$,
        0]
];
var TraceStepList = [1, n1, _TSL,
    0, () => exports.TraceStep$
];
var PropertyMap = 128 | 0;
var ResultRow = [2, n1, _RR,
    0, [0,
        0],
    [() => CustomerData,
        0]
];
exports.DescribeSchema$ = [9, n1, _DS,
    { [_h]: ["GET", "/namespaces/{namespaceId}/schema", 200] }, () => exports.DescribeSchemaInput$, () => exports.DescribeSchemaOutput$
];
exports.GraphTraverse$ = [9, n1, _GT,
    { [_h]: ["POST", "/namespaces/{namespaceId}/graph/traverse", 200] }, () => exports.GraphTraverseInput$, () => exports.GraphTraverseOutput$
];
exports.KBSearch$ = [9, n1, _KBS,
    { [_h]: ["POST", "/namespaces/{namespaceId}/kb/search", 200] }, () => exports.KBSearchInput$, () => exports.KBSearchOutput$
];
exports.Query$ = [9, n1, _Q,
    { [_h]: ["POST", "/namespaces/{namespaceId}/query", 200] }, () => exports.QueryInput$, () => exports.QueryOutput$
];
exports.RunSparqlQuery$ = [9, n1, _RSQ,
    { [_h]: ["POST", "/namespaces/{namespaceId}/sparql", 200] }, () => exports.RunSparqlQueryInput$, () => exports.RunSparqlQueryOutput$
];
exports.TranslateSPARQL$ = [9, n1, _TSPARQL,
    { [_h]: ["POST", "/namespaces/{namespaceId}/translate", 200] }, () => exports.TranslateSPARQLInput$, () => exports.TranslateSPARQLOutput$
];
