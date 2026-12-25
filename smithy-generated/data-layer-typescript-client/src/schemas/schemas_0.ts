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

// smithy-typescript generated code
import { TypeRegistry } from "@smithy/core/schema";
import type {
  StaticErrorSchema,
  StaticListSchema,
  StaticMapSchema,
  StaticOperationSchema,
  StaticSimpleSchema,
  StaticStructureSchema,
} from "@smithy/types";

import { DataLayerServiceServiceException } from "../models/DataLayerServiceServiceException";
import {
  AccessDeniedError,
  DataSourceUnavailableError,
  InternalServerError,
  NamespaceNotFoundError,
  NoResultError,
  OntologyNotPublishedError,
  QueryRejectedError,
  QueryTimeoutError,
  QueryTranslationError,
  RateLimitExceededError,
  ServiceUnavailableError,
  ValidationError,
  VKGExecutionError,
} from "../models/errors";

/* eslint no-var: 0 */
const _s_registry = TypeRegistry.for(_s);
export var DataLayerServiceServiceException$: StaticErrorSchema = [-3, _s, "DataLayerServiceServiceException", 0, [], []];
_s_registry.registerError(DataLayerServiceServiceException$, DataLayerServiceServiceException);
const n0_registry = TypeRegistry.for(n0);
const n1_registry = TypeRegistry.for(n1);
export var AccessDeniedError$: StaticErrorSchema = [-3, n0, _ADE,
  { [_e]: _c, [_hE]: 403 },
  [_m],
  [0], 1
];
n0_registry.registerError(AccessDeniedError$, AccessDeniedError);
export var InternalServerError$: StaticErrorSchema = [-3, n0, _ISE,
  { [_e]: _se, [_hE]: 500 },
  [_m],
  [0], 1
];
n0_registry.registerError(InternalServerError$, InternalServerError);
export var ServiceUnavailableError$: StaticErrorSchema = [-3, n0, _SUE,
  { [_e]: _se, [_hE]: 503 },
  [_m],
  [0], 1
];
n0_registry.registerError(ServiceUnavailableError$, ServiceUnavailableError);
export var ValidationError$: StaticErrorSchema = [-3, n0, _VE,
  { [_e]: _c },
  [_m, _co, _p, _r, _l, _re],
  [0, 0, 0, 0, () => ValidationLossList, () => ValidationRefusalList], 1
];
n0_registry.registerError(ValidationError$, ValidationError);
export var DataSourceUnavailableError$: StaticErrorSchema = [-3, n1, _DSUE,
  { [_e]: _se, [_hE]: 502 },
  [_m, _dSI],
  [0, 0], 1
];
n1_registry.registerError(DataSourceUnavailableError$, DataSourceUnavailableError);
export var NamespaceNotFoundError$: StaticErrorSchema = [-3, n1, _NNFE,
  { [_e]: _c, [_hE]: 404 },
  [_m, _nI, _rC],
  [0, 0, 0], 1
];
n1_registry.registerError(NamespaceNotFoundError$, NamespaceNotFoundError);
export var NoResultError$: StaticErrorSchema = [-3, n1, _NRE,
  { [_e]: _c, [_hE]: 404 },
  [_m, _t],
  [0, 1], 1
];
n1_registry.registerError(NoResultError$, NoResultError);
export var OntologyNotPublishedError$: StaticErrorSchema = [-3, n1, _ONPE,
  { [_e]: _c, [_hE]: 409 },
  [_m, _nI],
  [0, 0], 1
];
n1_registry.registerError(OntologyNotPublishedError$, OntologyNotPublishedError);
export var QueryRejectedError$: StaticErrorSchema = [-3, n1, _QRE,
  { [_e]: _c, [_hE]: 400 },
  [_m, _rC],
  [0, 0], 2
];
n1_registry.registerError(QueryRejectedError$, QueryRejectedError);
export var QueryTimeoutError$: StaticErrorSchema = [-3, n1, _QTE,
  { [_e]: _se, [_hE]: 504 },
  [_m, _e, _lM],
  [0, 0, 1], 1
];
n1_registry.registerError(QueryTimeoutError$, QueryTimeoutError);
export var QueryTranslationError$: StaticErrorSchema = [-3, n1, _QTEu,
  { [_e]: _c, [_hE]: 400 },
  [_m],
  [0], 1
];
n1_registry.registerError(QueryTranslationError$, QueryTranslationError);
export var RateLimitExceededError$: StaticErrorSchema = [-3, n1, _RLEE,
  { [_e]: _c, [_hE]: 429 },
  [_m, _rAS],
  [0, 1], 1
];
n1_registry.registerError(RateLimitExceededError$, RateLimitExceededError);
export var VKGExecutionError$: StaticErrorSchema = [-3, n1, _VKGEE,
  { [_e]: _se, [_hE]: 502 },
  [_m],
  [0], 1
];
n1_registry.registerError(VKGExecutionError$, VKGExecutionError);
/**
 * TypeRegistry instances containing modeled errors.
 * @internal
 *
 */
export const errorTypeRegistries = [
  _s_registry,
  n0_registry,
  n1_registry,
]
var CustomerData: StaticSimpleSchema = [0, n1, _CD, 8, 0];
var NaturalLanguageQuery: StaticSimpleSchema = [0, n1, _NLQ, 8, 0];
export var ValidationLoss$: StaticStructureSchema = [3, n0, _VL,
  0,
  [_o, _p, _rea, _m],
  [0, 0, 0, 0], 4
];
export var ValidationRefusal$: StaticStructureSchema = [3, n0, _VR,
  0,
  [_p, _co, _m],
  [0, 0, 0], 3
];
export var Citation$: StaticStructureSchema = [3, n1, _C,
  0,
  [_sT, _sI],
  [0, 0], 2
];
export var Clarification$: StaticStructureSchema = [3, n1, _Cl,
  0,
  [_cI, _q, _op],
  [0, [() => CustomerData, 0], [() => ClarificationOptionList, 0]], 3
];
export var ClarificationAnswer$: StaticStructureSchema = [3, n1, _CA,
  0,
  [_i, _te],
  [0, [() => NaturalLanguageQuery, 0]], 1
];
export var ClarificationOption$: StaticStructureSchema = [3, n1, _CO,
  0,
  [_i, _la, _qu],
  [0, [() => CustomerData, 0], [() => CustomerData, 0]], 3
];
export var ConfidenceScore$: StaticStructureSchema = [3, n1, _CS,
  0,
  [_sc, _ra],
  [1, 0], 1
];
export var ConformanceWarning$: StaticStructureSchema = [3, n1, _CW,
  0,
  [_ro, _sh, _m, _com, _d, _fN, _r],
  [1, 0, 0, 0, 2, 0, 0], 3
];
export var DescribeSchemaInput$: StaticStructureSchema = [3, n1, _DSI,
  0,
  [_nI, _iP, _mR],
  [[0, 1], [2, { [_hQ]: _iP }], [1, { [_hQ]: _mR }]], 1
];
export var DescribeSchemaOutput$: StaticStructureSchema = [3, n1, _DSO,
  0,
  [_cl, _oV],
  [() => SchemaClassList, 0], 1
];
export var DimensionFilter$: StaticStructureSchema = [3, n1, _DF,
  0,
  [_n, _v, _ope],
  [0, [() => CustomerData, 0], 0], 2
];
export var DroppedResult$: StaticStructureSchema = [3, n1, _DR,
  0,
  [_t, _st, _con, _th, _rCo, _tr, _qU, _sG],
  [1, 0, 1, 1, 1, 2, [() => CustomerData, 0], [() => CustomerData, 0]]
];
export var Entity$: StaticStructureSchema = [3, n1, _E,
  0,
  [_u, _la, _ty, _pr],
  [0, 0, 0, 128 | 0], 2
];
export var GraphContext$: StaticStructureSchema = [3, n1, _GC,
  0,
  [_en, _rel],
  [() => EntityList, () => RelationshipList]
];
export var GraphTraverseInput$: StaticStructureSchema = [3, n1, _GTI,
  0,
  [_nI, _sU, _mD, _rF, _di, _mR],
  [[0, 1], 0, 1, 64 | 0, 0, 1], 2
];
export var GraphTraverseOutput$: StaticStructureSchema = [3, n1, _GTO,
  0,
  [_en, _rel, _tra],
  [() => EntityList, () => RelationshipList, () => TraceStepList], 3
];
export var KBSearchInput$: StaticStructureSchema = [3, n1, _KBSI,
  0,
  [_nI, _qu, _tK, _mS, _sF, _eF],
  [[0, 1], [() => NaturalLanguageQuery, 0], 1, 1, 64 | 0, 64 | 0], 2
];
export var KBSearchOutput$: StaticStructureSchema = [3, n1, _KBSO,
  0,
  [_ch, _tra, _qEM],
  [[() => SupportingContentList, 0], () => TraceStepList, 0], 2
];
export var LlmModelUsage$: StaticStructureSchema = [3, n1, _LMU,
  0,
  [_mI, _iT, _oT, _mITPC],
  [0, 1, 1, 1], 4
];
export var LlmUsageMetrics$: StaticStructureSchema = [3, n1, _LUM,
  0,
  [_iT, _oT, _pM, _comp],
  [1, 1, () => LlmModelUsageList, 2], 4
];
export var QueryInput$: StaticStructureSchema = [3, n1, _QI,
  0,
  [_nI, _qu, _ex, _tO, _mo, _aC, _aCn, _st, _dim, _tM, _iS, _iDI, _mR, _iLU, _nC, _sB, _eV],
  [[0, 1], [() => NaturalLanguageQuery, 0], 2, 1, 0, 2, [() => ClarificationAnswer$, 0], 0, [() => DimensionFilterList, 0], 1, 2, 2, 1, 2, 2, 2, 2], 2
];
export var QueryOutput$: StaticStructureSchema = [3, n1, _QO,
  0,
  [_res, _rI, _sIe],
  [[() => QueryResult$, 0], 0, 0], 1
];
export var QueryResult$: StaticStructureSchema = [3, n1, _QR,
  0,
  [_t, _con, _tra, _rR, _sA, _qU, _sG, _sC, _gC, _oV, _dS, _pa, _eM, _lU, _cla, _oC, _sR, _sS, _ci, _tP, _sAu, _dSe, _f, _fR, _dR],
  [1, () => ConfidenceScore$, () => TraceStepList, [() => ResultRowList, 0], [() => CustomerData, 0], [() => CustomerData, 0], [() => CustomerData, 0], [() => SupportingContentList, 0], () => GraphContext$, 0, 64 | 0, 2, 0, () => LlmUsageMetrics$, [() => Clarification$, 0], 0, [() => StructuredRowList, 0], [() => SqlSourceList, 0], () => CitationList, [() => TaskPlan$, 0], [() => SubAnswerList, 0], 64 | 0, 2, 0, [() => DroppedResult$, 0]], 3
];
export var Relationship$: StaticStructureSchema = [3, n1, _R,
  0,
  [_sUo, _pU, _tU, _pL],
  [0, 0, 0, 0], 3
];
export var RunSparqlQueryInput$: StaticStructureSchema = [3, n1, _RSQI,
  0,
  [_nI, _sp],
  [[0, 1], 0], 2
];
export var RunSparqlQueryOutput$: StaticStructureSchema = [3, n1, _RSQO,
  0,
  [_col, _row, _rCo, _tr, _eS],
  [64 | 0, [() => SparqlResultRowList, 0], 1, 2, 0], 4
];
export var SchemaClass$: StaticStructureSchema = [3, n1, _SC,
  0,
  [_u, _la, _de, _pr, _pC],
  [0, 0, 0, () => SchemaPropertyList, 0], 2
];
export var SchemaProperty$: StaticStructureSchema = [3, n1, _SP,
  0,
  [_u, _la, _ran, _de],
  [0, 0, 0, 0], 2
];
export var SqlSource$: StaticStructureSchema = [3, n1, _SS,
  0,
  [_i, _k, _qu, _dSI],
  [0, 0, [() => CustomerData, 0], 0], 2
];
export var StructuredRow$: StaticStructureSchema = [3, n1, _SR,
  0,
  [_va, _sSI],
  [[() => ResultRow, 0], 0], 2
];
export var SubAnswer$: StaticStructureSchema = [3, n1, _SA,
  0,
  [_i, _q, _a, _t, _eM, _ci, _pa],
  [0, [() => CustomerData, 0], [() => CustomerData, 0], 1, 0, () => CitationList, 2], 2
];
export var SubQuestion$: StaticStructureSchema = [3, n1, _SQ,
  0,
  [_i, _te, _dO],
  [0, [() => CustomerData, 0], 64 | 0], 2
];
export var SupportingContent$: StaticStructureSchema = [3, n1, _SCu,
  0,
  [_cIh, _te, _sDI, _sDN, _rS, _eA],
  [0, [() => CustomerData, 0], 0, 0, 1, 64 | 0], 2
];
export var TaskPlan$: StaticStructureSchema = [3, n1, _TP,
  0,
  [_tI, _sQ],
  [0, [() => SubQuestionList, 0]], 2
];
export var TraceStep$: StaticStructureSchema = [3, n1, _TS,
  0,
  [_ste, _sta, _dM, _det, _m, _tUo, _pG, _wM, _cW, _fRl, _fRC],
  [0, 0, 1, 0, 0, 0, 0, 1, () => ConformanceWarningList, 64 | 1, 1], 2
];
export var TranslateSPARQLInput$: StaticStructureSchema = [3, n1, _TSPARQLI,
  0,
  [_nI, _qu],
  [[0, 1], [() => NaturalLanguageQuery, 0]], 2
];
export var TranslateSPARQLOutput$: StaticStructureSchema = [3, n1, _TSPARQLO,
  0,
  [_sQp, _con, _tra, _oV],
  [0, () => ConfidenceScore$, () => TraceStepList, 0], 3
];
var ValidationLossList: StaticListSchema = [1, n0, _VLL,
  0, () => ValidationLoss$
];
var ValidationRefusalList: StaticListSchema = [1, n0, _VRL,
  0, () => ValidationRefusal$
];
var CitationList: StaticListSchema = [1, n1, _CL,
  0, () => Citation$
];
var ClarificationOptionList: StaticListSchema = [1, n1, _COL,
  0, [() => ClarificationOption$,
    0]
];
var ConformanceWarningList: StaticListSchema = [1, n1, _CWL,
  0, () => ConformanceWarning$
];
var DimensionFilterList: StaticListSchema = [1, n1, _DFL,
  0, [() => DimensionFilter$,
    0]
];
var EntityList: StaticListSchema = [1, n1, _EL,
  0, () => Entity$
];
var FilterValueList = 64 | 0;
var FlaggedRowList = 64 | 1;
var LlmModelUsageList: StaticListSchema = [1, n1, _LMUL,
  0, () => LlmModelUsage$
];
var RelationshipList: StaticListSchema = [1, n1, _RL,
  0, () => Relationship$
];
var ResultRowList: StaticListSchema = [1, n1, _RRL,
  0, [() => ResultRow,
    0]
];
var SchemaClassList: StaticListSchema = [1, n1, _SCL,
  0, () => SchemaClass$
];
var SchemaPropertyList: StaticListSchema = [1, n1, _SPL,
  0, () => SchemaProperty$
];
var SparqlResultRow: StaticListSchema = [1, n1, _SRR,
  { [_spa]: 1 }, 15
];
var SparqlResultRowList: StaticListSchema = [1, n1, _SRRL,
  0, [() => SparqlResultRow,
    0]
];
var SqlSourceList: StaticListSchema = [1, n1, _SSL,
  0, [() => SqlSource$,
    0]
];
var StringList = 64 | 0;
var StructuredRowList: StaticListSchema = [1, n1, _SRL,
  0, [() => StructuredRow$,
    0]
];
var SubAnswerList: StaticListSchema = [1, n1, _SAL,
  0, [() => SubAnswer$,
    0]
];
var SubQuestionList: StaticListSchema = [1, n1, _SQL,
  0, [() => SubQuestion$,
    0]
];
var SupportingContentList: StaticListSchema = [1, n1, _SCLu,
  0, [() => SupportingContent$,
    0]
];
var TraceStepList: StaticListSchema = [1, n1, _TSL,
  0, () => TraceStep$
];
var PropertyMap = 128 | 0;
var ResultRow: StaticMapSchema = [2, n1, _RR,
  0, [0,
    0]
  , [() => CustomerData,
    0]
];
export var DescribeSchema$: StaticOperationSchema = [9, n1, _DS,
  { [_h]: ["GET", "/namespaces/{namespaceId}/schema", 200] }, () => DescribeSchemaInput$, () => DescribeSchemaOutput$
];
export var GraphTraverse$: StaticOperationSchema = [9, n1, _GT,
  { [_h]: ["POST", "/namespaces/{namespaceId}/graph/traverse", 200] }, () => GraphTraverseInput$, () => GraphTraverseOutput$
];
export var KBSearch$: StaticOperationSchema = [9, n1, _KBS,
  { [_h]: ["POST", "/namespaces/{namespaceId}/kb/search", 200] }, () => KBSearchInput$, () => KBSearchOutput$
];
export var Query$: StaticOperationSchema = [9, n1, _Q,
  { [_h]: ["POST", "/namespaces/{namespaceId}/query", 200] }, () => QueryInput$, () => QueryOutput$
];
export var RunSparqlQuery$: StaticOperationSchema = [9, n1, _RSQ,
  { [_h]: ["POST", "/namespaces/{namespaceId}/sparql", 200] }, () => RunSparqlQueryInput$, () => RunSparqlQueryOutput$
];
export var TranslateSPARQL$: StaticOperationSchema = [9, n1, _TSPARQL,
  { [_h]: ["POST", "/namespaces/{namespaceId}/translate", 200] }, () => TranslateSPARQLInput$, () => TranslateSPARQLOutput$
];
