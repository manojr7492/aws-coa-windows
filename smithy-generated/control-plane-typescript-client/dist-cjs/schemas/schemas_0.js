"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetStudioDraftInput$ = exports.GetStudioChecksOutput$ = exports.GetStudioChecksInput$ = exports.GetStudioAcceptPreviewOutput$ = exports.GetStudioAcceptPreviewInput$ = exports.DiscardStudioChangeSetOutput$ = exports.DiscardStudioChangeSetInput$ = exports.DeleteStudioQuestionOutput$ = exports.DeleteStudioQuestionInput$ = exports.CheckStudioQuestionOutput$ = exports.CheckStudioQuestionInput$ = exports.ApplyStudioChangesOutput$ = exports.ApplyStudioChangesInput$ = exports.ApplyStudioChangeSetOutput$ = exports.ApplyStudioChangeSetInput$ = exports.PlatformGrantSummary$ = exports.ListPrincipalGrantsOutput$ = exports.ListPrincipalGrantsInput$ = exports.ListPlatformGrantsOutput$ = exports.ListPlatformGrantsInput$ = exports.ListNamespaceGrantsOutput$ = exports.ListNamespaceGrantsInput$ = exports.GrantSummary$ = exports.DeletePlatformGrantOutput$ = exports.DeletePlatformGrantInput$ = exports.DeleteGrantOutput$ = exports.DeleteGrantInput$ = exports.CreatePlatformGrantRequest$ = exports.CreatePlatformGrantOutput$ = exports.CreatePlatformGrantInput$ = exports.CreateGrantRequest$ = exports.CreateGrantOutput$ = exports.CreateGrantInput$ = exports.ValidationRefusal$ = exports.ValidationLoss$ = exports.OntologyInductionHealth$ = exports.HealthCheckOutput$ = exports.GetSystemHealthOutput$ = exports.errorTypeRegistries = exports.BreakingMetricsConflictError$ = exports.StudioQueryTimeoutError$ = exports.StudioQueryFailedError$ = exports.StudioConflictError$ = exports.ValidationError$ = exports.ServiceUnavailableError$ = exports.NotFoundError$ = exports.InternalServerError$ = exports.ConflictError$ = exports.AccessDeniedError$ = exports.ControlPlaneServiceServiceException$ = void 0;
exports.StudioPreviewGraph$ = exports.StudioPreviewError$ = exports.StudioPreviewEdge$ = exports.StudioMetricsCheck$ = exports.StudioMessage$ = exports.StudioMatch$ = exports.StudioMapping$ = exports.StudioLabel$ = exports.StudioInstantChecks$ = exports.StudioHistoryEntry$ = exports.StudioGraphNode$ = exports.StudioGraphEdge$ = exports.StudioFindingCounts$ = exports.StudioFinding$ = exports.StudioDraftCounts$ = exports.StudioDataChecks$ = exports.StudioConflictDetail$ = exports.StudioChatEvent$ = exports.StudioChangeSetStale$ = exports.StudioChangeSet$ = exports.StudioAttribute$ = exports.SendStudioMessageOutput$ = exports.SendStudioMessageInput$ = exports.SearchStudioTermsOutput$ = exports.SearchStudioTermsInput$ = exports.RunStudioQueryOutput$ = exports.RunStudioQueryInput$ = exports.RedoStudioChangeOutput$ = exports.RedoStudioChangeInput$ = exports.RebaseStudioDraftOutput$ = exports.RebaseStudioDraftInput$ = exports.PutStudioQuestionOutput$ = exports.PutStudioQuestionInput$ = exports.PreviewStudioChangeSetOutput$ = exports.PreviewStudioChangeSetInput$ = exports.OpenStudioDraftOutput$ = exports.OpenStudioDraftInput$ = exports.ListStudioQuestionsOutput$ = exports.ListStudioQuestionsInput$ = exports.ListStudioHistoryOutput$ = exports.ListStudioHistoryInput$ = exports.ListStudioEventsOutput$ = exports.ListStudioEventsInput$ = exports.ListStudioChangeSetsOutput$ = exports.ListStudioChangeSetsInput$ = exports.GetStudioTermOutput$ = exports.GetStudioTermInput$ = exports.GetStudioGraphOutput$ = exports.GetStudioGraphInput$ = exports.GetStudioDraftOutput$ = void 0;
exports.EvaluateWarning$ = exports.EvaluateTimeRange$ = exports.EvaluateSegmentGroup$ = exports.EvaluateSegment$ = exports.EvaluateResolvedRange$ = exports.EvaluateMetricsOutput$ = exports.EvaluateMetricsInput$ = exports.EvaluateGroupBy$ = exports.EvaluateGroup$ = exports.EvaluateFilter$ = exports.EvaluateColumn$ = exports.EvaluateCatalogFilterField$ = exports.EvaluateCatalogEntity$ = exports.DeleteSegmentInput$ = exports.DeleteMetricInput$ = exports.CreateMetricOutput$ = exports.CreateMetricInput$ = exports.CompileMetricsOutput$ = exports.CompileMetricsInput$ = exports.CoaNativeImportReport$ = exports.BulkDeleteMetricsOutput$ = exports.BulkDeleteMetricsInput$ = exports.BulkDeleteFilter$ = exports.AggregateFilter$ = exports.UndoStudioChangeOutput$ = exports.UndoStudioChangeInput$ = exports.SuggestStudioQuestionsOutput$ = exports.SuggestStudioQuestionsInput$ = exports.StudioTurn$ = exports.StudioTermRef$ = exports.StudioTermProperty$ = exports.StudioTermHit$ = exports.StudioTablesCheck$ = exports.StudioSuggestedQuestion$ = exports.StudioStructuredTerm$ = exports.StudioStructuredGroup$ = exports.StudioStructuredCheck$ = exports.StudioSelectedTerm$ = exports.StudioRuleTerm$ = exports.StudioRulesCheck$ = exports.StudioRuleGroup$ = exports.StudioRuleFinding$ = exports.StudioRuleAttribute$ = exports.StudioRename$ = exports.StudioRebaseFailure$ = exports.StudioQuestionCoverage$ = exports.StudioQuestionCheck$ = exports.StudioQuestion$ = exports.StudioQueryCell$ = exports.StudioPreviewNode$ = void 0;
exports.UpdateMetricOutput$ = exports.UpdateMetricInput$ = exports.SegmentPreset$ = exports.SegmentParameter$ = exports.SegmentMatching$ = exports.SegmentDescription$ = exports.OssieImportReport$ = exports.MetricSqlBody$ = exports.MetricSparqlBody$ = exports.MetricRecordsImportReport$ = exports.MetricParameter$ = exports.MetricMeasure$ = exports.MetricJoin$ = exports.MetricImportValidationReport$ = exports.MetricFragmentBody$ = exports.MetricFilter$ = exports.MetricExpression$ = exports.MetricDialect$ = exports.MetricDefinition$ = exports.MetricAiContext$ = exports.MetricAggregateMeasure$ = exports.MetricAggregateBody$ = exports.Metric$ = exports.ListSegmentsOutput$ = exports.ListSegmentsInput$ = exports.ListMetricsOutput$ = exports.ListMetricsInput$ = exports.JoinOn$ = exports.InterchangeReportItem$ = exports.InterchangeCarriedItem$ = exports.ImportOsiOutput$ = exports.ImportOsiInput$ = exports.ImportMetricsOutput$ = exports.ImportMetricsInput$ = exports.ImportJobOutput$ = exports.GovernedDocumentsImportReport$ = exports.GetSegmentOutput$ = exports.GetSegmentInput$ = exports.GetOsiUploadUrlOutput$ = exports.GetOsiUploadUrlInput$ = exports.GetMetricOutput$ = exports.GetMetricInput$ = exports.GetImportJobInput$ = exports.GetEvaluateCatalogOutput$ = exports.GetEvaluateCatalogInput$ = exports.FragmentSpec$ = exports.ExportOsiOutput$ = exports.ExportOsiInput$ = exports.ExportMetricsOutput$ = exports.ExportMetricsInput$ = void 0;
exports.IngestOntologyFromS3Output$ = exports.IngestOntologyFromS3Input$ = exports.IngestJobResult$ = exports.IngestJob$ = exports.GraphVertex$ = exports.GraphSearchOutput$ = exports.GraphSearchInput$ = exports.GraphSearchHit$ = exports.GraphNeighbor$ = exports.GraphEdge$ = exports.GetOntologyVersionOutput$ = exports.GetOntologyVersionInput$ = exports.GetOntologyUploadUrlOutput$ = exports.GetOntologyUploadUrlInput$ = exports.GetOntologyOverviewInput$ = exports.GetOntologyOutput$ = exports.GetOntologyInput$ = exports.GetOntologyDeploymentInput$ = exports.GetIngestStatusOutput$ = exports.GetIngestStatusInput$ = exports.GetGraphObjectPropertyInput$ = exports.GetGraphDatatypePropertyInput$ = exports.GetGraphClassInput$ = exports.FetchOntologyOutput$ = exports.FetchOntologyInput$ = exports.DownloadOntologyOutput$ = exports.DownloadOntologyInput$ = exports.DeployOntologyVersionOutput$ = exports.DeployOntologyVersionInput$ = exports.DeleteOntologyInput$ = exports.CatalogGaps$ = exports.BreakingMetricsConflictDetail$ = exports.BreakingMetric$ = exports.UpdateNamespaceStatusOutput$ = exports.UpdateNamespaceStatusInput$ = exports.UpdateNamespaceOutput$ = exports.UpdateNamespaceInput$ = exports.NamespaceSummary$ = exports.NamespaceDetail$ = exports.ListNamespacesOutput$ = exports.ListNamespacesInput$ = exports.GetNamespaceOutput$ = exports.GetNamespaceInput$ = exports.DeleteNamespaceOutput$ = exports.DeleteNamespaceInput$ = exports.CreateNamespaceOutput$ = exports.CreateNamespaceInput$ = exports.ValidationWarning$ = exports.ValidateMetricOutput$ = exports.ValidateMetricInput$ = void 0;
exports.GetProposalValidationJobInput$ = exports.GetProposalUploadUrlsOutput$ = exports.GetProposalUploadUrlsInput$ = exports.GetProposalOutput$ = exports.GetProposalInput$ = exports.GetInferRulesJobOutput$ = exports.GetInferRulesJobInput$ = exports.GetInferConstraintsJobOutput$ = exports.GetInferConstraintsJobInput$ = exports.GetInductionJobOutput$ = exports.GetInductionJobInput$ = exports.GetDryRunRulesJobOutput$ = exports.GetDryRunRulesJobInput$ = exports.FoundationalOntologySummary$ = exports.DryRunViolationExample$ = exports.DryRunRulesOutput$ = exports.DryRunRulesInput$ = exports.DryRunRuleResult$ = exports.DroppedTable$ = exports.DraftRuleOutput$ = exports.DraftRuleInput$ = exports.DeleteRuleOutput$ = exports.DeleteRuleInput$ = exports.DatatypeRepairChange$ = exports.CreateRuleOutput$ = exports.CreateRuleInput$ = exports.ConceptMatch$ = exports.CompileConstraintsOutput$ = exports.CompileConstraintsInput$ = exports.CancelProposalOutput$ = exports.CancelProposalInput$ = exports.BridgeReport$ = exports.BridgeOptions$ = exports.AcceptProposalOutput$ = exports.AcceptProposalInput$ = exports.UploadOntologyOutput$ = exports.UploadOntologyInput$ = exports.OntologyVersionSummary$ = exports.OntologyRecord$ = exports.OntologyPropertySummary$ = exports.OntologyOverview$ = exports.OntologyDiffSummary$ = exports.OntologyDiffCounts$ = exports.OntologyDeployment$ = exports.OntologyClassSummary$ = exports.MissingMappedColumn$ = exports.ListOntologyVersionsOutput$ = exports.ListOntologyVersionsInput$ = exports.ListOntologiesOutput$ = exports.ListOntologiesInput$ = void 0;
exports.GetNamespaceRoleInput$ = exports.ValidateProposalOutput$ = exports.ValidateProposalInput$ = exports.UpdateRuleOutput$ = exports.UpdateRuleInput$ = exports.UpdateProposalOutput$ = exports.UpdateProposalInput$ = exports.StartInductionOutput$ = exports.StartInductionInput$ = exports.Rule$ = exports.RepairProposalDatatypesOutput$ = exports.RepairProposalDatatypesInput$ = exports.RejectProposalsOutput$ = exports.RejectProposalsInput$ = exports.PublishRulesOutput$ = exports.PublishRulesInput$ = exports.ProposalValidationReport$ = exports.ProposalValidationFinding$ = exports.ProposalSummary$ = exports.ProposalMetadata$ = exports.LoadFoundationalOntologyOutput$ = exports.LoadFoundationalOntologyInput$ = exports.ListRulesOutput$ = exports.ListRulesInput$ = exports.ListProposalsOutput$ = exports.ListProposalsInput$ = exports.ListInductionJobsOutput$ = exports.ListInductionJobsInput$ = exports.ListInducedDatasourcesOutput$ = exports.ListInducedDatasourcesInput$ = exports.ListFoundationalOntologiesOutput$ = exports.ListFoundationalOntologiesInput$ = exports.InferRulesOutput$ = exports.InferRulesInput$ = exports.InferConstraintsOutput$ = exports.InferConstraintsInput$ = exports.InductionReport$ = exports.InductionJobSummary$ = exports.InducedDatasource$ = exports.ImportRulesOutput$ = exports.ImportRulesInput$ = exports.GetRuleUploadUrlOutput$ = exports.GetRuleUploadUrlInput$ = exports.GetRuleTurtleOutput$ = exports.GetRuleTurtleInput$ = exports.GetRuleOutput$ = exports.GetRuleInput$ = exports.GetRuleImportJobOutput$ = exports.GetRuleImportJobInput$ = exports.GetProposalValidationJobOutput$ = void 0;
exports.PrimaryKeyInput$ = exports.PreprocessingIssue$ = exports.OntologyGuide$ = exports.MetadataOverrides$ = exports.ListSourceTablesOutput$ = exports.ListSourceTablesInput$ = exports.ListSourcesOutput$ = exports.ListSourcesInput$ = exports.ListSourceScanJobsOutput$ = exports.ListSourceScanJobsInput$ = exports.KeepRescanRemovalOutput$ = exports.KeepRescanRemovalInput$ = exports.JdbcConfiguration$ = exports.GlueConfiguration$ = exports.GetSourceUploadUrlsOutput$ = exports.GetSourceUploadUrlsInput$ = exports.GetSourceTableOutput$ = exports.GetSourceTableInput$ = exports.GetSourceScanJobOutput$ = exports.GetSourceScanJobInput$ = exports.GetSourceOutput$ = exports.GetSourceOperationOutput$ = exports.GetSourceOperationInput$ = exports.ForeignKeyOutput$ = exports.ForeignKeyInput$ = exports.ExtractionConfig$ = exports.EventRescanConfig$ = exports.DocumentSourceDetail$ = exports.DeleteSourceOutput$ = exports.DeleteSourceInput$ = exports.DatabricksSqlWarehouseConfiguration$ = exports.DatabaseSourceDetail$ = exports.CustomConnectorConfiguration$ = exports.CreateSourceOutput$ = exports.CreateSourceOperationOutput$ = exports.CreateSourceOperationInput$ = exports.CreateSourceInput$ = exports.CreateDocumentSourceInput$ = exports.CreateDatabaseSourceInput$ = exports.ColumnMetadata$ = exports.BusinessMetadataOutput$ = exports.ApproveSourceOutput$ = exports.ApproveSourceInput$ = exports.RoleSummary$ = exports.RoleDetail$ = exports.ListPlatformRolesOutput$ = exports.ListPlatformRolesInput$ = exports.ListNamespaceRolesOutput$ = exports.ListNamespaceRolesInput$ = exports.GetNamespaceRoleOutput$ = void 0;
exports.DiscardStudioChangeSet$ = exports.DeleteStudioQuestion$ = exports.CheckStudioQuestion$ = exports.ApplyStudioChangeSet$ = exports.ApplyStudioChanges$ = exports.ListPrincipalGrants$ = exports.ListPlatformGrants$ = exports.ListNamespaceGrants$ = exports.DeletePlatformGrant$ = exports.DeleteGrant$ = exports.CreatePlatformGrant$ = exports.CreateGrant$ = exports.HealthCheck$ = exports.GetSystemHealth$ = exports.MetricImportResult$ = exports.UploadUrl$ = exports.UploadFileRequest$ = exports.UpdateSourceTableMetadataOutput$ = exports.UpdateSourceTableMetadataInput$ = exports.UpdateSourceTableKeysOutput$ = exports.UpdateSourceTableKeysInput$ = exports.UpdateSourceMetadataOutput$ = exports.UpdateSourceMetadataInput$ = exports.UpdateSourceColumnMetadataOutput$ = exports.UpdateSourceColumnMetadataInput$ = exports.TechnicalMetadataOutput$ = exports.TableSummary$ = exports.StopSourceIngestionOutput$ = exports.StopSourceIngestionInput$ = exports.SparqlPredicateDeclaration$ = exports.SparqlConfiguration$ = exports.SourceSummary$ = exports.ScanJobEntry$ = exports.ReviewSourceTableOutput$ = exports.ReviewSourceTableInput$ = exports.ReviewSourceColumnOutput$ = exports.ReviewSourceColumnInput$ = exports.RescanTableDiff$ = exports.RescanSourceOutput$ = exports.RescanSourceInput$ = exports.RescanSchedule$ = exports.RescanFieldChange$ = exports.RescanColumnChange$ = exports.RejectSourceOutput$ = exports.RejectSourceInput$ = exports.PutSourceRescanScheduleOutput$ = exports.PutSourceRescanScheduleInput$ = exports.PutSourceEventRescanOutput$ = exports.PutSourceEventRescanInput$ = exports.PrimaryKeyOutput$ = void 0;
exports.GetGraphDatatypeProperty$ = exports.GetGraphClass$ = exports.FetchOntology$ = exports.DownloadOntology$ = exports.DeployOntologyVersion$ = exports.DeleteOntology$ = exports.UpdateNamespaceStatus$ = exports.UpdateNamespace$ = exports.ListNamespaces$ = exports.GetNamespace$ = exports.DeleteNamespace$ = exports.CreateNamespace$ = exports.ValidateMetric$ = exports.UpdateMetric$ = exports.ListSegments$ = exports.ListMetrics$ = exports.ImportOsi$ = exports.ImportMetrics$ = exports.GetSegment$ = exports.GetOsiUploadUrl$ = exports.GetMetric$ = exports.GetImportJob$ = exports.GetEvaluateCatalog$ = exports.ExportOsi$ = exports.ExportMetrics$ = exports.EvaluateMetrics$ = exports.DeleteSegment$ = exports.DeleteMetric$ = exports.CreateMetric$ = exports.CompileMetrics$ = exports.BulkDeleteMetrics$ = exports.UndoStudioChange$ = exports.SuggestStudioQuestions$ = exports.SendStudioMessage$ = exports.SearchStudioTerms$ = exports.RunStudioQuery$ = exports.RedoStudioChange$ = exports.RebaseStudioDraft$ = exports.PutStudioQuestion$ = exports.PreviewStudioChangeSet$ = exports.OpenStudioDraft$ = exports.ListStudioQuestions$ = exports.ListStudioHistory$ = exports.ListStudioEvents$ = exports.ListStudioChangeSets$ = exports.GetStudioTerm$ = exports.GetStudioGraph$ = exports.GetStudioDraft$ = exports.GetStudioChecks$ = exports.GetStudioAcceptPreview$ = void 0;
exports.ApproveSource$ = exports.ListPlatformRoles$ = exports.ListNamespaceRoles$ = exports.GetNamespaceRole$ = exports.ValidateProposal$ = exports.UpdateRule$ = exports.UpdateProposal$ = exports.StartInduction$ = exports.RepairProposalDatatypes$ = exports.RejectProposals$ = exports.PublishRules$ = exports.LoadFoundationalOntology$ = exports.ListRules$ = exports.ListProposals$ = exports.ListInductionJobs$ = exports.ListInducedDatasources$ = exports.ListFoundationalOntologies$ = exports.InferRules$ = exports.InferConstraints$ = exports.ImportRules$ = exports.GetRuleUploadUrl$ = exports.GetRuleTurtle$ = exports.GetRuleImportJob$ = exports.GetRule$ = exports.GetProposalValidationJob$ = exports.GetProposalUploadUrls$ = exports.GetProposal$ = exports.GetInferRulesJob$ = exports.GetInferConstraintsJob$ = exports.GetInductionJob$ = exports.GetDryRunRulesJob$ = exports.DryRunRules$ = exports.DraftRule$ = exports.DeleteRule$ = exports.CreateRule$ = exports.CompileConstraints$ = exports.CancelProposal$ = exports.AcceptProposal$ = exports.UploadOntology$ = exports.ListOntologyVersions$ = exports.ListOntologies$ = exports.IngestOntologyFromS3$ = exports.GraphSearch$ = exports.GetOntologyVersion$ = exports.GetOntologyUploadUrl$ = exports.GetOntologyOverview$ = exports.GetOntologyDeployment$ = exports.GetOntology$ = exports.GetIngestStatus$ = exports.GetGraphObjectProperty$ = void 0;
exports.UpdateSourceTableMetadata$ = exports.UpdateSourceTableKeys$ = exports.UpdateSourceMetadata$ = exports.UpdateSourceColumnMetadata$ = exports.StopSourceIngestion$ = exports.ReviewSourceTable$ = exports.ReviewSourceColumn$ = exports.RescanSource$ = exports.RejectSource$ = exports.PutSourceRescanSchedule$ = exports.PutSourceEventRescan$ = exports.ListSourceTables$ = exports.ListSourceScanJobs$ = exports.ListSources$ = exports.KeepRescanRemoval$ = exports.GetSourceUploadUrls$ = exports.GetSourceTable$ = exports.GetSourceScanJob$ = exports.GetSource$ = exports.DeleteSource$ = exports.CreateSource$ = void 0;
const _ADE = "AccessDeniedError";
const _AF = "AggregateFilter";
const _AFL = "AggregateFilterList";
const _AP = "AcceptProposal";
const _API = "AcceptProposalInput";
const _APO = "AcceptProposalOutput";
const _AS = "ApproveSource";
const _ASC = "ApplyStudioChanges";
const _ASCI = "ApplyStudioChangesInput";
const _ASCO = "ApplyStudioChangesOutput";
const _ASCS = "ApplyStudioChangeSet";
const _ASCSI = "ApplyStudioChangeSetInput";
const _ASCSO = "ApplyStudioChangeSetOutput";
const _ASI = "ApproveSourceInput";
const _ASO = "ApproveSourceOutput";
const _BDF = "BulkDeleteFilter";
const _BDM = "BulkDeleteMetrics";
const _BDMI = "BulkDeleteMetricsInput";
const _BDMO = "BulkDeleteMetricsOutput";
const _BM = "BreakingMetric";
const _BMCD = "BreakingMetricsConflictDetail";
const _BMCE = "BreakingMetricsConflictError";
const _BML = "BreakingMetricList";
const _BMO = "BusinessMetadataOutput";
const _BO = "BridgeOptions";
const _BR = "BridgeReport";
const _CC = "CompileConstraints";
const _CCC = "CustomConnectorConfiguration";
const _CCI = "CompileConstraintsInput";
const _CCO = "CompileConstraintsOutput";
const _CD = "ColumnDenylist";
const _CDSI = "CreateDatabaseSourceInput";
const _CDSIr = "CreateDocumentSourceInput";
const _CE = "ConflictError";
const _CG = "CatalogGaps";
const _CGI = "CreateGrantInput";
const _CGO = "CreateGrantOutput";
const _CGR = "CreateGrantRequest";
const _CGr = "CreateGrant";
const _CM = "ConceptMatch";
const _CMI = "CompileMetricsInput";
const _CMIr = "CreateMetricInput";
const _CML = "ConceptMatchList";
const _CMLo = "ColumnMetadataList";
const _CMO = "CompileMetricsOutput";
const _CMOr = "CreateMetricOutput";
const _CMo = "ColumnMetadata";
const _CMom = "CompileMetrics";
const _CMr = "CreateMetric";
const _CN = "CreateNamespace";
const _CNI = "CreateNamespaceInput";
const _CNIR = "CoaNativeImportReport";
const _CNO = "CreateNamespaceOutput";
const _CP = "CancelProposal";
const _CPG = "CreatePlatformGrant";
const _CPGI = "CreatePlatformGrantInput";
const _CPGO = "CreatePlatformGrantOutput";
const _CPGR = "CreatePlatformGrantRequest";
const _CPI = "CancelProposalInput";
const _CPO = "CancelProposalOutput";
const _CR = "CreateRule";
const _CRI = "CreateRuleInput";
const _CRO = "CreateRuleOutput";
const _CS = "CreateSource";
const _CSI = "CreateSourceInput";
const _CSO = "CreateSourceOutput";
const _CSOI = "CreateSourceOperationInput";
const _CSOO = "CreateSourceOperationOutput";
const _CSQ = "CheckStudioQuestion";
const _CSQI = "CheckStudioQuestionInput";
const _CSQO = "CheckStudioQuestionOutput";
const _DG = "DeleteGrant";
const _DGI = "DeleteGrantInput";
const _DGO = "DeleteGrantOutput";
const _DJM = "DimensionJoinMap";
const _DM = "DeleteMetric";
const _DMI = "DeleteMetricInput";
const _DN = "DeleteNamespace";
const _DNI = "DeleteNamespaceInput";
const _DNO = "DeleteNamespaceOutput";
const _DO = "DeleteOntology";
const _DOI = "DeleteOntologyInput";
const _DOIo = "DownloadOntologyInput";
const _DOO = "DownloadOntologyOutput";
const _DOV = "DeployOntologyVersion";
const _DOVI = "DeployOntologyVersionInput";
const _DOVO = "DeployOntologyVersionOutput";
const _DOo = "DownloadOntology";
const _DPG = "DeletePlatformGrant";
const _DPGI = "DeletePlatformGrantInput";
const _DPGO = "DeletePlatformGrantOutput";
const _DR = "DeleteRule";
const _DRC = "DatatypeRepairChange";
const _DRCL = "DatatypeRepairChangeList";
const _DRI = "DeleteRuleInput";
const _DRIr = "DraftRuleInput";
const _DRO = "DeleteRuleOutput";
const _DROr = "DraftRuleOutput";
const _DRR = "DryRunRules";
const _DRRI = "DryRunRulesInput";
const _DRRO = "DryRunRulesOutput";
const _DRRR = "DryRunRuleResult";
const _DRRRL = "DryRunRuleResultList";
const _DRVE = "DryRunViolationExample";
const _DRVEL = "DryRunViolationExampleList";
const _DRr = "DraftRule";
const _DS = "DeleteSegment";
const _DSCS = "DiscardStudioChangeSet";
const _DSCSI = "DiscardStudioChangeSetInput";
const _DSCSO = "DiscardStudioChangeSetOutput";
const _DSD = "DatabaseSourceDetail";
const _DSDo = "DocumentSourceDetail";
const _DSI = "DeleteSegmentInput";
const _DSIe = "DeleteSourceInput";
const _DSO = "DeleteSourceOutput";
const _DSQ = "DeleteStudioQuestion";
const _DSQI = "DeleteStudioQuestionInput";
const _DSQO = "DeleteStudioQuestionOutput";
const _DSWC = "DatabricksSqlWarehouseConfiguration";
const _DSe = "DeleteSource";
const _DT = "DroppedTable";
const _DTL = "DroppedTableList";
const _DVL = "DistinctValueList";
const _EC = "EvaluateColumn";
const _ECE = "EvaluateCatalogEntity";
const _ECEL = "EvaluateCatalogEntityList";
const _ECFF = "EvaluateCatalogFilterField";
const _ECFFL = "EvaluateCatalogFilterFieldList";
const _ECL = "EvaluateColumnList";
const _ECx = "ExtractionConfig";
const _EF = "EvaluateFilter";
const _EFL = "EvaluateFilterList";
const _EG = "EvaluateGroup";
const _EGB = "EvaluateGroupBy";
const _EGBL = "EvaluateGroupByList";
const _EGL = "EvaluateGroupList";
const _EI = "ExternalId";
const _EM = "EvaluateMetrics";
const _EMI = "EvaluateMetricsInput";
const _EMIx = "ExportMetricsInput";
const _EMO = "EvaluateMetricsOutput";
const _EMOx = "ExportMetricsOutput";
const _EMx = "ExportMetrics";
const _EO = "ExportOsi";
const _EOI = "ExportOsiInput";
const _EOO = "ExportOsiOutput";
const _ERC = "EventRescanConfig";
const _ERL = "EvaluateRowList";
const _ERR = "EvaluateResolvedRange";
const _ES = "EvaluateSegment";
const _ESG = "EvaluateSegmentGroup";
const _ESGL = "EvaluateSegmentGroupList";
const _ESL = "EvaluateSegmentList";
const _ETR = "EvaluateTimeRange";
const _EW = "EvaluateWarning";
const _EWL = "EvaluateWarningList";
const _FKI = "ForeignKeyInput";
const _FKIL = "ForeignKeyInputList";
const _FKL = "ForeignKeyList";
const _FKO = "ForeignKeyOutput";
const _FO = "FetchOntology";
const _FOI = "FetchOntologyInput";
const _FOL = "FoundationalOntologyList";
const _FOO = "FetchOntologyOutput";
const _FOS = "FoundationalOntologySummary";
const _FS = "FragmentSpec";
const _GC = "GlueConfiguration";
const _GDIR = "GovernedDocumentsImportReport";
const _GDRRJ = "GetDryRunRulesJob";
const _GDRRJI = "GetDryRunRulesJobInput";
const _GDRRJO = "GetDryRunRulesJobOutput";
const _GE = "GraphEdge";
const _GEC = "GetEvaluateCatalog";
const _GECI = "GetEvaluateCatalogInput";
const _GECO = "GetEvaluateCatalogOutput";
const _GEL = "GraphEdgeList";
const _GGC = "GetGraphClass";
const _GGCI = "GetGraphClassInput";
const _GGDP = "GetGraphDatatypeProperty";
const _GGDPI = "GetGraphDatatypePropertyInput";
const _GGOP = "GetGraphObjectProperty";
const _GGOPI = "GetGraphObjectPropertyInput";
const _GICJ = "GetInferConstraintsJob";
const _GICJI = "GetInferConstraintsJobInput";
const _GICJO = "GetInferConstraintsJobOutput";
const _GIJ = "GetImportJob";
const _GIJI = "GetImportJobInput";
const _GIJIe = "GetInductionJobInput";
const _GIJO = "GetInductionJobOutput";
const _GIJe = "GetInductionJob";
const _GIRJ = "GetInferRulesJob";
const _GIRJI = "GetInferRulesJobInput";
const _GIRJO = "GetInferRulesJobOutput";
const _GIS = "GetIngestStatus";
const _GISI = "GetIngestStatusInput";
const _GISO = "GetIngestStatusOutput";
const _GM = "GetMetric";
const _GMI = "GetMetricInput";
const _GMO = "GetMetricOutput";
const _GN = "GraphNeighbor";
const _GNI = "GetNamespaceInput";
const _GNO = "GetNamespaceOutput";
const _GNR = "GetNamespaceRole";
const _GNRI = "GetNamespaceRoleInput";
const _GNRO = "GetNamespaceRoleOutput";
const _GNe = "GetNamespace";
const _GO = "GetOntology";
const _GOD = "GetOntologyDeployment";
const _GODI = "GetOntologyDeploymentInput";
const _GOI = "GetOntologyInput";
const _GOO = "GetOntologyOutput";
const _GOOI = "GetOntologyOverviewInput";
const _GOOe = "GetOntologyOverview";
const _GOUU = "GetOsiUploadUrl";
const _GOUUI = "GetOsiUploadUrlInput";
const _GOUUIe = "GetOntologyUploadUrlInput";
const _GOUUO = "GetOsiUploadUrlOutput";
const _GOUUOe = "GetOntologyUploadUrlOutput";
const _GOUUe = "GetOntologyUploadUrl";
const _GOV = "GetOntologyVersion";
const _GOVI = "GetOntologyVersionInput";
const _GOVO = "GetOntologyVersionOutput";
const _GP = "GrantPrincipal";
const _GPI = "GetProposalInput";
const _GPO = "GetProposalOutput";
const _GPUU = "GetProposalUploadUrls";
const _GPUUI = "GetProposalUploadUrlsInput";
const _GPUUO = "GetProposalUploadUrlsOutput";
const _GPVJ = "GetProposalValidationJob";
const _GPVJI = "GetProposalValidationJobInput";
const _GPVJO = "GetProposalValidationJobOutput";
const _GPe = "GetProposal";
const _GR = "GetRule";
const _GRI = "GetRuleInput";
const _GRIJ = "GetRuleImportJob";
const _GRIJI = "GetRuleImportJobInput";
const _GRIJO = "GetRuleImportJobOutput";
const _GRO = "GetRuleOutput";
const _GRT = "GetRuleTurtle";
const _GRTI = "GetRuleTurtleInput";
const _GRTO = "GetRuleTurtleOutput";
const _GRUU = "GetRuleUploadUrl";
const _GRUUI = "GetRuleUploadUrlInput";
const _GRUUO = "GetRuleUploadUrlOutput";
const _GS = "GrantSummary";
const _GSAP = "GetStudioAcceptPreview";
const _GSAPI = "GetStudioAcceptPreviewInput";
const _GSAPO = "GetStudioAcceptPreviewOutput";
const _GSC = "GetStudioChecks";
const _GSCI = "GetStudioChecksInput";
const _GSCO = "GetStudioChecksOutput";
const _GSD = "GetStudioDraft";
const _GSDI = "GetStudioDraftInput";
const _GSDO = "GetStudioDraftOutput";
const _GSG = "GetStudioGraph";
const _GSGI = "GetStudioGraphInput";
const _GSGO = "GetStudioGraphOutput";
const _GSH = "GraphSearchHit";
const _GSHL = "GraphSearchHitList";
const _GSHO = "GetSystemHealthOutput";
const _GSHe = "GetSystemHealth";
const _GSI = "GetSegmentInput";
const _GSIr = "GraphSearchInput";
const _GSL = "GrantSummaryList";
const _GSO = "GetSegmentOutput";
const _GSOI = "GetSourceOperationInput";
const _GSOO = "GetSourceOperationOutput";
const _GSOe = "GetSourceOutput";
const _GSOr = "GraphSearchOutput";
const _GSSJ = "GetSourceScanJob";
const _GSSJI = "GetSourceScanJobInput";
const _GSSJO = "GetSourceScanJobOutput";
const _GST = "GetStudioTerm";
const _GSTI = "GetStudioTermInput";
const _GSTIe = "GetSourceTableInput";
const _GSTO = "GetStudioTermOutput";
const _GSTOe = "GetSourceTableOutput";
const _GSTe = "GetSourceTable";
const _GSUU = "GetSourceUploadUrls";
const _GSUUI = "GetSourceUploadUrlsInput";
const _GSUUO = "GetSourceUploadUrlsOutput";
const _GSe = "GetSegment";
const _GSet = "GetSource";
const _GSr = "GraphSearch";
const _GV = "GraphVertex";
const _HC = "HealthCheck";
const _HCO = "HealthCheckOutput";
const _IC = "InferConstraints";
const _ICI = "InterchangeCarriedItem";
const _ICIn = "InferConstraintsInput";
const _ICL = "InterchangeCarriedList";
const _ICO = "InferConstraintsOutput";
const _ID = "InducedDatasource";
const _IDL = "InducedDatasourceList";
const _IJ = "IngestJob";
const _IJO = "ImportJobOutput";
const _IJR = "IngestJobResult";
const _IJS = "InductionJobSummary";
const _IJSL = "InductionJobSummaryList";
const _IM = "ImportMetrics";
const _IMI = "ImportMetricsInput";
const _IMO = "ImportMetricsOutput";
const _IO = "ImportOsi";
const _IOFS = "IngestOntologyFromS3";
const _IOFSI = "IngestOntologyFromS3Input";
const _IOFSO = "IngestOntologyFromS3Output";
const _IOI = "ImportOsiInput";
const _IOO = "ImportOsiOutput";
const _IR = "InductionReport";
const _IRI = "InterchangeReportItem";
const _IRIm = "ImportRulesInput";
const _IRIn = "InferRulesInput";
const _IRL = "InterchangeReportList";
const _IRO = "ImportRulesOutput";
const _IROn = "InferRulesOutput";
const _IRm = "ImportRules";
const _IRn = "InferRules";
const _ISE = "InternalServerError";
const _JC = "JdbcConfiguration";
const _JO = "JoinOn";
const _JOL = "JoinOnList";
const _KRR = "KeepRescanRemoval";
const _KRRI = "KeepRescanRemovalInput";
const _KRRO = "KeepRescanRemovalOutput";
const _LFO = "ListFoundationalOntologies";
const _LFOI = "ListFoundationalOntologiesInput";
const _LFOIo = "LoadFoundationalOntologyInput";
const _LFOO = "ListFoundationalOntologiesOutput";
const _LFOOo = "LoadFoundationalOntologyOutput";
const _LFOo = "LoadFoundationalOntology";
const _LID = "ListInducedDatasources";
const _LIDI = "ListInducedDatasourcesInput";
const _LIDO = "ListInducedDatasourcesOutput";
const _LIJ = "ListInductionJobs";
const _LIJI = "ListInductionJobsInput";
const _LIJO = "ListInductionJobsOutput";
const _LM = "ListMetrics";
const _LMI = "ListMetricsInput";
const _LMO = "ListMetricsOutput";
const _LN = "ListNamespaces";
const _LNG = "ListNamespaceGrants";
const _LNGI = "ListNamespaceGrantsInput";
const _LNGO = "ListNamespaceGrantsOutput";
const _LNI = "ListNamespacesInput";
const _LNO = "ListNamespacesOutput";
const _LNR = "ListNamespaceRoles";
const _LNRI = "ListNamespaceRolesInput";
const _LNRO = "ListNamespaceRolesOutput";
const _LO = "ListOntologies";
const _LOI = "ListOntologiesInput";
const _LOO = "ListOntologiesOutput";
const _LOV = "ListOntologyVersions";
const _LOVI = "ListOntologyVersionsInput";
const _LOVO = "ListOntologyVersionsOutput";
const _LP = "ListProposals";
const _LPG = "ListPlatformGrants";
const _LPGI = "ListPlatformGrantsInput";
const _LPGIi = "ListPrincipalGrantsInput";
const _LPGO = "ListPlatformGrantsOutput";
const _LPGOi = "ListPrincipalGrantsOutput";
const _LPGi = "ListPrincipalGrants";
const _LPI = "ListProposalsInput";
const _LPO = "ListProposalsOutput";
const _LPR = "ListPlatformRoles";
const _LPRI = "ListPlatformRolesInput";
const _LPRO = "ListPlatformRolesOutput";
const _LR = "ListRules";
const _LRI = "ListRulesInput";
const _LRO = "ListRulesOutput";
const _LS = "ListSegments";
const _LSCS = "ListStudioChangeSets";
const _LSCSI = "ListStudioChangeSetsInput";
const _LSCSO = "ListStudioChangeSetsOutput";
const _LSE = "ListStudioEvents";
const _LSEI = "ListStudioEventsInput";
const _LSEO = "ListStudioEventsOutput";
const _LSH = "ListStudioHistory";
const _LSHI = "ListStudioHistoryInput";
const _LSHO = "ListStudioHistoryOutput";
const _LSI = "ListSegmentsInput";
const _LSIi = "ListSourcesInput";
const _LSO = "ListSegmentsOutput";
const _LSOi = "ListSourcesOutput";
const _LSQ = "ListStudioQuestions";
const _LSQI = "ListStudioQuestionsInput";
const _LSQO = "ListStudioQuestionsOutput";
const _LSSJ = "ListSourceScanJobs";
const _LSSJI = "ListSourceScanJobsInput";
const _LSSJO = "ListSourceScanJobsOutput";
const _LST = "ListSourceTables";
const _LSTI = "ListSourceTablesInput";
const _LSTO = "ListSourceTablesOutput";
const _LSi = "ListSources";
const _M = "Metric";
const _MAB = "MetricAggregateBody";
const _MAC = "MetricAiContext";
const _MAM = "MetricAggregateMeasure";
const _MD = "MetricDefinition";
const _MDL = "MetricDefinitionList";
const _MDLe = "MetricDialectList";
const _MDe = "MetricDialect";
const _ME = "MetricExpression";
const _MF = "MetricFilter";
const _MFB = "MetricFragmentBody";
const _MFL = "MetricFilterList";
const _MIR = "MetricImportResult";
const _MIVR = "MetricImportValidationReport";
const _MJ = "MetricJoin";
const _MJL = "MetricJoinList";
const _ML = "MetricList";
const _MM = "MetricMeasure";
const _MMC = "MissingMappedColumn";
const _MMCL = "MissingMappedColumnList";
const _MML = "MetricMeasureList";
const _MO = "MetadataOverrides";
const _MP = "MetricParameter";
const _MPL = "MetricParameterList";
const _MRIR = "MetricRecordsImportReport";
const _MSB = "MetricSparqlBody";
const _MSBe = "MetricSqlBody";
const _ND = "NamespaceDetail";
const _NFE = "NotFoundError";
const _NS = "NamespaceSummary";
const _NSL = "NamespaceSummaryList";
const _OCS = "OntologyClassSummary";
const _OCSL = "OntologyClassSummaryList";
const _OD = "OntologyDeployment";
const _ODC = "OntologyDiffCounts";
const _ODS = "OntologyDiffSummary";
const _OE = "OwnerEmail";
const _OG = "OntologyGuide";
const _OIH = "OntologyInductionHealth";
const _OIR = "OssieImportReport";
const _OO = "OntologyOverview";
const _OPS = "OntologyPropertySummary";
const _OPSL = "OntologyPropertySummaryList";
const _OR = "OntologyRecord";
const _ORL = "OntologyRecordList";
const _OSD = "OpenStudioDraft";
const _OSDI = "OpenStudioDraftInput";
const _OSDO = "OpenStudioDraftOutput";
const _OVS = "OntologyVersionSummary";
const _OVSL = "OntologyVersionSummaryList";
const _PGS = "PlatformGrantSummary";
const _PGSL = "PlatformGrantSummaryList";
const _PI = "PrincipalId";
const _PIL = "PreprocessingIssueList";
const _PIr = "PreprocessingIssue";
const _PKI = "PrimaryKeyInput";
const _PKO = "PrimaryKeyOutput";
const _PM = "PresetMap";
const _PMr = "ProposalMetadata";
const _PR = "PublishRules";
const _PRI = "PublishRulesInput";
const _PRO = "PublishRulesOutput";
const _PS = "ProposalSummary";
const _PSCS = "PreviewStudioChangeSet";
const _PSCSI = "PreviewStudioChangeSetInput";
const _PSCSO = "PreviewStudioChangeSetOutput";
const _PSER = "PutSourceEventRescan";
const _PSERI = "PutSourceEventRescanInput";
const _PSERO = "PutSourceEventRescanOutput";
const _PSL = "ProposalSummaryList";
const _PSQ = "PutStudioQuestion";
const _PSQI = "PutStudioQuestionInput";
const _PSQO = "PutStudioQuestionOutput";
const _PSRS = "PutSourceRescanSchedule";
const _PSRSI = "PutSourceRescanScheduleInput";
const _PSRSO = "PutSourceRescanScheduleOutput";
const _PU = "PresignedUrl";
const _PVF = "ProposalValidationFinding";
const _PVFL = "ProposalValidationFindingList";
const _PVR = "ProposalValidationReport";
const _R = "Rule";
const _RCC = "RescanColumnChange";
const _RCCL = "RescanColumnChangeList";
const _RD = "RoleDetail";
const _RFC = "RescanFieldChange";
const _RFCL = "RescanFieldChangeList";
const _RL = "RuleList";
const _RP = "RejectProposals";
const _RPD = "RepairProposalDatatypes";
const _RPDI = "RepairProposalDatatypesInput";
const _RPDO = "RepairProposalDatatypesOutput";
const _RPI = "RejectProposalsInput";
const _RPO = "RejectProposalsOutput";
const _RS = "RoleSummary";
const _RSC = "RedoStudioChange";
const _RSCI = "RedoStudioChangeInput";
const _RSCIe = "ReviewSourceColumnInput";
const _RSCO = "RedoStudioChangeOutput";
const _RSCOe = "ReviewSourceColumnOutput";
const _RSCe = "ReviewSourceColumn";
const _RSD = "RebaseStudioDraft";
const _RSDI = "RebaseStudioDraftInput";
const _RSDO = "RebaseStudioDraftOutput";
const _RSI = "RejectSourceInput";
const _RSIe = "RescanSourceInput";
const _RSL = "RoleSummaryList";
const _RSO = "RejectSourceOutput";
const _RSOe = "RescanSourceOutput";
const _RSQ = "RunStudioQuery";
const _RSQI = "RunStudioQueryInput";
const _RSQO = "RunStudioQueryOutput";
const _RST = "ReviewSourceTable";
const _RSTI = "ReviewSourceTableInput";
const _RSTO = "ReviewSourceTableOutput";
const _RSe = "RescanSchedule";
const _RSej = "RejectSource";
const _RSes = "RescanSource";
const _RTD = "RescanTableDiff";
const _SA = "StudioAttribute";
const _SAL = "StudioAttributeList";
const _SAu = "SupersededAnnotations";
const _SC = "SparqlConfiguration";
const _SCD = "StudioConflictDetail";
const _SCE = "StudioConflictError";
const _SCEL = "StudioChatEventList";
const _SCEt = "StudioChatEvent";
const _SCS = "StudioChangeSet";
const _SCSL = "StudioChangeSetList";
const _SCSS = "StudioChangeSetStale";
const _SD = "SegmentDescription";
const _SDC = "StudioDataChecks";
const _SDCt = "StudioDraftCounts";
const _SDL = "SegmentDescriptionList";
const _SF = "StudioFinding";
const _SFC = "StudioFindingCounts";
const _SFL = "StudioFindingList";
const _SGE = "StudioGraphEdge";
const _SGEL = "StudioGraphEdgeList";
const _SGN = "StudioGraphNode";
const _SGNL = "StudioGraphNodeList";
const _SHE = "StudioHistoryEntry";
const _SHEL = "StudioHistoryEntryList";
const _SI = "StartInduction";
const _SIC = "StudioInstantChecks";
const _SII = "StartInductionInput";
const _SIO = "StartInductionOutput";
const _SJE = "ScanJobEntry";
const _SJEL = "ScanJobEntryList";
const _SL = "StudioLabel";
const _SLL = "StudioLabelList";
const _SM = "StudioMapping";
const _SMC = "StudioMetricsCheck";
const _SML = "StudioMappingList";
const _SMLt = "StudioMatchList";
const _SMLtu = "StudioMessageList";
const _SMe = "SegmentMatching";
const _SMt = "StudioMatch";
const _SMtu = "StudioMessage";
const _SP = "SegmentParameter";
const _SPD = "SparqlPredicateDeclaration";
const _SPE = "StudioPreviewEdge";
const _SPEL = "StudioPreviewEdgeList";
const _SPEt = "StudioPreviewError";
const _SPG = "StudioPreviewGraph";
const _SPL = "SegmentParameterList";
const _SPLe = "SegmentPresetList";
const _SPN = "StudioPreviewNode";
const _SPNL = "StudioPreviewNodeList";
const _SPP = "SparqlPredicatePolicy";
const _SPe = "SegmentPreset";
const _SQ = "StudioQuestion";
const _SQC = "StudioQueryCell";
const _SQCt = "StudioQuestionCheck";
const _SQCtu = "StudioQuestionCoverage";
const _SQFE = "StudioQueryFailedError";
const _SQL = "StudioQuestionList";
const _SQR = "StudioQueryRow";
const _SQRL = "StudioQueryRowList";
const _SQTE = "StudioQueryTimeoutError";
const _SR = "StudioRename";
const _SRA = "StudioRuleAttribute";
const _SRAL = "StudioRuleAttributeList";
const _SRC = "StudioRulesCheck";
const _SRF = "StudioRebaseFailure";
const _SRFL = "StudioRebaseFailureList";
const _SRFLt = "StudioRuleFindingList";
const _SRFt = "StudioRuleFinding";
const _SRG = "StudioRuleGroup";
const _SRL = "StudioRenameList";
const _SRT = "StudioRuleTerm";
const _SRTL = "StudioRuleTermList";
const _SS = "SourceSummary";
const _SSC = "StudioStructuredCheck";
const _SSG = "StudioStructuredGroup";
const _SSI = "StopSourceIngestion";
const _SSII = "StopSourceIngestionInput";
const _SSIO = "StopSourceIngestionOutput";
const _SSL = "SourceSummaryList";
const _SSM = "SendStudioMessage";
const _SSMI = "SendStudioMessageInput";
const _SSMO = "SendStudioMessageOutput";
const _SSQ = "StudioSuggestedQuestion";
const _SSQI = "SuggestStudioQuestionsInput";
const _SSQL = "StudioSuggestedQuestionList";
const _SSQO = "SuggestStudioQuestionsOutput";
const _SSQu = "SuggestStudioQuestions";
const _SST = "StudioSelectedTerm";
const _SSTI = "SearchStudioTermsInput";
const _SSTL = "StudioSelectedTermList";
const _SSTLt = "StudioStructuredTermList";
const _SSTO = "SearchStudioTermsOutput";
const _SSTe = "SearchStudioTerms";
const _SSTt = "StudioStructuredTerm";
const _ST = "StudioTurn";
const _STC = "StudioTablesCheck";
const _STH = "StudioTermHit";
const _STHL = "StudioTermHitList";
const _STP = "StudioTermProperty";
const _STPL = "StudioTermPropertyList";
const _STR = "StudioTermRef";
const _STRL = "StudioTermRefList";
const _SUE = "ServiceUnavailableError";
const _TMO = "TechnicalMetadataOutput";
const _TS = "TableSummary";
const _TSL = "TableSummaryList";
const _UFR = "UploadFileRequest";
const _UFRL = "UploadFileRequestList";
const _UM = "UpdateMetric";
const _UMI = "UpdateMetricInput";
const _UMO = "UpdateMetricOutput";
const _UN = "UpdateNamespace";
const _UNI = "UpdateNamespaceInput";
const _UNO = "UpdateNamespaceOutput";
const _UNS = "UpdateNamespaceStatus";
const _UNSI = "UpdateNamespaceStatusInput";
const _UNSO = "UpdateNamespaceStatusOutput";
const _UO = "UploadOntology";
const _UOI = "UploadOntologyInput";
const _UOO = "UploadOntologyOutput";
const _UP = "UpdateProposal";
const _UPI = "UpdateProposalInput";
const _UPO = "UpdateProposalOutput";
const _UR = "UpdateRule";
const _URI = "UpdateRuleInput";
const _URO = "UpdateRuleOutput";
const _USC = "UndoStudioChange";
const _USCI = "UndoStudioChangeInput";
const _USCM = "UpdateSourceColumnMetadata";
const _USCMI = "UpdateSourceColumnMetadataInput";
const _USCMO = "UpdateSourceColumnMetadataOutput";
const _USCO = "UndoStudioChangeOutput";
const _USM = "UpdateSourceMetadata";
const _USMI = "UpdateSourceMetadataInput";
const _USMO = "UpdateSourceMetadataOutput";
const _USTK = "UpdateSourceTableKeys";
const _USTKI = "UpdateSourceTableKeysInput";
const _USTKO = "UpdateSourceTableKeysOutput";
const _USTM = "UpdateSourceTableMetadata";
const _USTMI = "UpdateSourceTableMetadataInput";
const _USTMO = "UpdateSourceTableMetadataOutput";
const _UU = "UploadUrl";
const _UUL = "UploadUrlList";
const _VE = "ValidationError";
const _VL = "ValidationLoss";
const _VLL = "ValidationLossList";
const _VM = "ValidateMetric";
const _VMI = "ValidateMetricInput";
const _VMO = "ValidateMetricOutput";
const _VP = "ValidateProposal";
const _VPI = "ValidateProposalInput";
const _VPO = "ValidateProposalOutput";
const _VR = "ValidationRefusal";
const _VRL = "ValidationRefusalList";
const _VW = "ValidationWarning";
const _VWL = "ValidationWarningList";
const _a = "after";
const _aA = "appliedAt";
const _aB = "appliedBy";
const _aBM = "acknowledgedBreakingMetrics";
const _aC = "attributeCount";
const _aCi = "aiContext";
const _aCx = "axiomCount";
const _aD = "allowedDimensions";
const _aDCN = "athenaDataCatalogName";
const _aDH = "autoDeployHeld";
const _aDI = "autoDeployId";
const _aDS = "autoDeployStatus";
const _aE = "answerExecutions";
const _aEc = "acceptError";
const _aL = "altLabels";
const _aLc = "acceptLosses";
const _aM = "allowedMetrics";
const _aMu = "authMode";
const _aOI = "appliedOpIndexes";
const _aP = "acceptProgress";
const _aR = "appliedRevision";
const _aTE = "appendedToExisting";
const _aV = "allowedValues";
const _aVc = "activeVersion";
const _aWN = "athenaWorkgroupName";
const _ab = "absence";
const _ac = "active";
const _ad = "added";
const _ag = "aggregate";
const _agg = "agg";
const _al = "alias";
const _an = "answerable";
const _ap = "applies";
const _as = "as";
const _at = "at";
const _att = "attributes";
const _au = "author";
const _aut = "authority";
const _b = "body";
const _bE = "bedrockEmbeddings";
const _bM = "breakingMetrics";
const _bMA = "bedrockModelArn";
const _bME = "breakingMetricsError";
const _bMEC = "breakingMetricsErrorCode";
const _bMH = "breakingMetricsHidden";
const _bMu = "businessMetadata";
const _bO = "bridgeOptions";
const _bP = "basePeriod";
const _bR = "bridgeReport";
const _bV = "baseVersion";
const _br = "breaking";
const _c = "client";
const _cA = "createdAt";
const _cARA = "crossAccountRoleArn";
const _cAh = "checkedAt";
const _cAo = "completedAt";
const _cAol = "columnsApproved";
const _cB = "createdBy";
const _cC = "checkCatalog";
const _cCC = "customConnectorConfiguration";
const _cCl = "classCount";
const _cCo = "columnCount";
const _cD = "columnDenylist";
const _cDOR = "confirmDiscardOpenReview";
const _cDo = "columnDefinitions";
const _cE = "confirmEmpty";
const _cEh = "chunksEmbed";
const _cFA = "connectorFunctionArn";
const _cG = "catalogGaps";
const _cGh = "chunksGraph";
const _cI = "catalogId";
const _cL = "columnLinks";
const _cLLM = "chunksLLM";
const _cN = "columnName";
const _cNo = "coaNative";
const _cO = "chunkOverlap";
const _cP = "columnsProcessed";
const _cPD = "columnsPendingDeletion";
const _cPe = "cedarPolicy";
const _cPo = "constraintsPublished";
const _cQ = "competencyQuestions";
const _cR = "canRedo";
const _cRI = "currentRunId";
const _cRT = "clientRequestToken";
const _cRr = "createdRevision";
const _cS = "changeSet";
const _cSA = "credentialSecretArn";
const _cSI = "changeSetId";
const _cSh = "changeSets";
const _cShu = "chunkSize";
const _cT = "clientToken";
const _cTo = "contentType";
const _cTon = "confidenceThreshold";
const _cU = "canUndo";
const _cUl = "classUri";
const _cUo = "constraintsUrl";
const _ca = "calendar";
const _can = "canonical";
const _car = "carried";
const _cc = "constraint_config";
const _ch = "children";
const _cha = "changed";
const _chan = "changes";
const _che = "checked";
const _cl = "classes";
const _co = "code";
const _col = "columns";
const _colu = "column";
const _com = "comment";
const _comm = "comments";
const _con = "content";
const _conc = "concurrency";
const _conf = "confidence";
const _conv = "conversions";
const _cou = "counts";
const _coun = "count";
const _cr = "created";
const _crt = "custom_rules_turtle";
const _ct = "custom_turtle";
const _d = "detail";
const _dA = "discardedAt";
const _dAe = "deleteAll";
const _dB = "discardedBy";
const _dBe = "definedBy";
const _dC = "diffCounts";
const _dCa = "databricksCatalog";
const _dCe = "definedColumns";
const _dD = "databaseDetails";
const _dDo = "documentDetails";
const _dE = "deleteError";
const _dEI = "datasourceExternalId";
const _dEa = "dataEndpoint";
const _dF = "documentFormat";
const _dI = "domainIri";
const _dIa = "datasourceId";
const _dIat = "datasourceIds";
const _dIe = "deploymentId";
const _dJ = "dimensionJoins";
const _dL = "descriptionLlm";
const _dN = "displayName";
const _dNG = "dataNamedGraph";
const _dNa = "databaseName";
const _dP = "datatypeProperties";
const _dPV = "deletePrevVersions";
const _dPo = "documentsProcessed";
const _dR = "dryRun";
const _dRa = "datasetsResolved";
const _dS = "diffSummary";
const _dSI = "dataSourceId";
const _dSWC = "databricksSqlWarehouseConfiguration";
const _dSa = "databaseSource";
const _dSo = "documentSource";
const _dT = "domainTag";
const _dTG = "defaultTimeGrain";
const _dTa = "dataType";
const _dTe = "definedTables";
const _dTo = "domainTags";
const _dTr = "droppedTables";
const _dU = "downloadUrl";
const _dUo = "downloadUrls";
const _dV = "defaultValue";
const _dVi = "distinctValues";
const _dZPI = "dataZoneProjectId";
const _da = "data";
const _dat = "datatype";
const _data = "datatypes";
const _datab = "database";
const _datas = "datasets";
const _datase = "dataset";
const _dataso = "datasources";
const _de = "declared";
const _dec = "decision";
const _def = "default";
const _del = "deleted";
const _dep = "deploy";
const _des = "description";
const _det = "details";
const _di = "diff";
const _dia = "dialect";
const _dial = "dialects";
const _dim = "dimensions";
const _dime = "dimension";
const _dir = "direction";
const _do = "domain";
const _doc = "documents";
const _dt = "domain_tag";
const _dy = "dynamodb";
const _e = "error";
const _eA = "endedAt";
const _eC = "errorCode";
const _eCm = "embeddingCount";
const _eCn = "entityClass";
const _eCx = "extractionConfig";
const _eE = "executionEngine";
const _eF = "effectiveFrom";
const _eG = "expectedGeneration";
const _eI = "entityId";
const _eIS = "expiresInSeconds";
const _eIx = "expiresIn";
const _eIxt = "externalId";
const _eM = "elapsedMs";
const _eMR = "expectedMetricRevisions";
const _eMr = "errorMessage";
const _eMx = "extractionMode";
const _eOI = "excludeOntologyId";
const _ePE = "enablePropositionExtraction";
const _eR = "expectedRevision";
const _eRI = "expectedRunId";
const _eRv = "eventRescan";
const _eS = "elapsedSeconds";
const _eSn = "enrichmentSource";
const _eT = "eventType";
const _eTE = "enableTableExtraction";
const _eUA = "expectedUpdatedAt";
const _eV = "enableVersioning";
const _ed = "editable";
const _edg = "edges";
const _en = "entries";
const _ena = "enabled";
const _end = "end";
const _enf = "enforceable";
const _eng = "engine";
const _ent = "entity";
const _enti = "entities";
const _eoi = "exclude_ontology_id";
const _er = "errors";
const _ev = "events";
const _ex = "expectation";
const _exa = "examples";
const _exp = "explanation";
const _expr = "expressible";
const _expre = "expression";
const _f = "focus";
const _fE = "filesErrored";
const _fI = "fromIri";
const _fK = "foreignKeys";
const _fLE = "firstLlmError";
const _fM = "fragmentMetrics";
const _fN = "focusNode";
const _fS = "filesSkipped";
const _fT = "failedTables";
const _fTi = "filesTotal";
const _fW = "filterWarnings";
const _fa = "failures";
const _fi = "findings";
const _fie = "field";
const _fiel = "fields";
const _fil = "filter";
const _file = "filename";
const _files = "files";
const _filt = "filters";
const _fo = "form";
const _for = "format";
const _fou = "found";
const _fr = "fragment";
const _fu = "functional";
const _g = "grant";
const _gA = "grantedAt";
const _gAr = "graphArn";
const _gB = "grantedBy";
const _gBr = "groupBy";
const _gC = "glueConfiguration";
const _gCN = "glueConnectionName";
const _gD = "governedDocuments";
const _gI = "grantId";
const _gM = "groundingMode";
const _gO = "groundingOverrides";
const _gOI = "groundingOntologyIds";
const _gOU = "groundingOntologiesUsed";
const _gS = "graphStore";
const _gT = "groundedTo";
const _gTl = "glossaryTerms";
const _gU = "graphUris";
const _gUr = "graphUri";
const _ge = "generation";
const _gr = "grants";
const _gra = "graph";
const _grai = "grain";
const _gro = "grounded";
const _grou = "groups";
const _h = "hidden";
const _hE = "httpError";
const _hP = "httpPath";
const _hQ = "httpQuery";
const _hV = "headVersion";
const _hi = "hits";
const _ho = "host";
const _ht = "http";
const _i = "instant";
const _iBI = "isBuiltIn";
const _iC = "inferredCount";
const _iCm = "importedCount";
const _iEC = "inferEntityClassifications";
const _iF = "inverseFunctional";
const _iG = "ingestionGeneration";
const _iM = "isMapped";
const _iOI = "inducedOntologyId";
const _iPK = "isPartitionKey";
const _iR = "isRescan";
const _iV = "iriValued";
const _ic = "inferred_constraints";
const _id = "id";
const _ide = "identity";
const _im = "imported";
const _in = "input";
const _inc = "include";
const _inf = "info";
const _ins = "instructions";
const _ir = "iri";
const _iri = "iris";
const _it = "items";
const _j = "joins";
const _jC = "jdbcConfiguration";
const _jI = "jobId";
const _jo = "jobs";
const _k = "kind";
const _ke = "key";
const _l = "losses";
const _lC = "lastCheck";
const _lCl = "llmCalls";
const _lD = "labelDiffers";
const _lDa = "latestDeployment";
const _lF = "llmFailures";
const _lS = "lastSeq";
const _lSA = "lastScanAt";
const _lSJI = "lastScanJobId";
const _lT = "licenseTier";
const _la = "label";
const _lab = "labels";
const _lan = "language";
const _lang = "lang";
const _le = "left";
const _li = "limit";
const _lin = "links";
const _lo = "loss";
const _loc = "location";
const _log = "logic";
const _lt = "license_tier";
const _m = "message";
const _mC = "messageCode";
const _mCI = "missingClassIri";
const _mCU = "matchedClassUri";
const _mCe = "metricsCreated";
const _mCi = "missingColumns";
const _mEE = "metadataEnrichmentEnabled";
const _mFF = "metricFilterFields";
const _mI = "metricId";
const _mIo = "modelId";
const _mK = "memberKey";
const _mM = "maxMembers";
const _mNT = "mapsNoTable";
const _mOI = "matchedOntologyId";
const _mP = "messageParams";
const _mPe = "metricsProcessed";
const _mR = "maxResults";
const _mRe = "metricRecords";
const _mT = "metricsTotal";
const _mTC = "multiTableClasses";
const _mTa = "matchType";
const _mTax = "maxTables";
const _mTi = "missingTables";
const _mU = "metricsUpdated";
const _mUa = "matchesUrl";
const _ma = "mappings";
const _man = "manifest";
const _mat = "matches";
const _matc = "matching";
const _max = "maximum";
const _me = "metrics";
const _mea = "measures";
const _meas = "measure";
const _mem = "members";
const _met = "metric";
const _meta = "metadata";
const _mi = "missing";
const _min = "minimum";
const _mo = "mode";
const _mod = "model";
const _mode = "models";
const _mor = "more";
const _n = "nodes";
const _nCC = "novelClassesCreated";
const _nE = "notExpressible";
const _nF = "notFound";
const _nI = "namespaceId";
const _nIe = "newIri";
const _nK = "neptuneKg";
const _nP = "namePrefix";
const _nT = "nextToken";
const _nTo = "novelTables";
const _na = "name";
const _nam = "names";
const _name = "namespace";
const _names = "namespaces";
const _ne = "neighbor";
const _new = "new";
const _no = "notes";
const _nu = "numeric";
const _nul = "nullable";
const _o = "opensearch";
const _oA = "openedAt";
const _oB = "openedBy";
const _oBr = "orderBy";
const _oC = "opCount";
const _oCn = "ontologyConcepts";
const _oD = "otherDeclared";
const _oG = "ontologyGuide";
const _oI = "ontologyInduction";
const _oIn = "ontologyId";
const _oIp = "opIndexes";
const _oIpd = "opId";
const _oIpn = "opIndex";
const _oL = "otherLabel";
const _oO = "operatorOverride";
const _oP = "objectProperties";
const _oPU = "ontologyPutUrl";
const _oR = "ontologyRemoved";
const _oS = "opSummaries";
const _oSM = "opSummaryMessages";
const _oSU = "ontologyS3Uri";
const _oT = "ontologyType";
const _oTn = "ontologyTurtle";
const _oU = "ontologyUrl";
const _oUP = "ontologyUriPrefix";
const _oUn = "ontologyUploaded";
const _oWN = "omitWhenNegated";
const _ob = "object";
const _of = "offset";
const _oi = "ontology_id";
const _ol = "old";
const _on = "on";
const _ont = "ontology";
const _onto = "ontologies";
const _op = "ops";
const _op_ = "op";
const _ope = "operator";
const _os = "ossie";
const _osi = "osi";
const _ot = "other";
const _ot_ = "ontology_type";
const _ov = "overlap";
const _ove = "overrides";
const _ow = "owner";
const _p = "path";
const _pC = "propertyCount";
const _pD = "pendingDeletion";
const _pEC = "preferredEntityClassifications";
const _pI = "principalId";
const _pIr = "proposalId";
const _pIre = "preprocessingIssues";
const _pIro = "proposalIds";
const _pK = "primaryKey";
const _pKa = "partitionKeys";
const _pL = "predicateLabel";
const _pN = "physicalName";
const _pOR = "publishedOutsideRules";
const _pP = "predicatePolicy";
const _pR = "pendingRelationships";
const _pS = "parseStatus";
const _pT = "principalType";
const _pTE = "pdfTextExtraction";
const _pTM = "parentTriplesMap";
const _pTr = "proposalType";
const _pTre = "preferredTopics";
const _pV = "profileVersion";
const _pVa = "parentVersion";
const _pVu = "publishedVersion";
const _pa = "parents";
const _par = "params";
const _para = "parameters";
const _param = "param";
const _part = "partial";
const _pas = "passed";
const _pe = "period";
const _po = "polarity";
const _por = "port";
const _pr = "principal";
const _pre = "preview";
const _pred = "predicate";
const _pres = "preset";
const _prese = "presets";
const _pro = "properties";
const _proc = "processed";
const _prog = "progress";
const _prop = "property";
const _propo = "proposals";
const _prov = "provenance";
const _q = "questions";
const _qE = "queryEngine";
const _qI = "questionId";
const _qW = "queryWarning";
const _q_ = "q";
const _qu = "query";
const _r = "rule";
const _rA = "roleArn";
const _rAV = "resetAfterVersion";
const _rB = "requestedBy";
const _rBM = "replacedByModel";
const _rBMS = "replacedByModelSubjects";
const _rBR = "replacedByRule";
const _rBe = "replacedBoilerplate";
const _rC = "rowCount";
const _rCe = "remoteCancellation";
const _rCep = "repairedCount";
const _rD = "rescanDiff";
const _rI = "ruleId";
const _rIe = "revisionId";
const _rIo = "roleId";
const _rIu = "runId";
const _rMC = "removedMappedClasses";
const _rMP = "removedMappedProperties";
const _rMT = "rerankMaxTokens";
const _rP = "rulesPublished";
const _rPU = "r2rmlPutUrl";
const _rR = "rebaseRequired";
const _rRe = "resolvedRange";
const _rS = "reviewStatus";
const _rSe = "rescanSchedule";
const _rT = "returnType";
const _rTr = "r2rmlTurtle";
const _rU = "r2rmlUrl";
const _rUr = "r2rmlUploaded";
const _rW = "rationaleWithheld";
const _rWe = "redshiftWorkgroup";
const _ra = "rationale";
const _ran = "range";
const _re = "refusals";
const _rea = "reason";
const _read = "read";
const _ref = "refused";
const _refe = "reference";
const _reg = "region";
const _rej = "rejected";
const _rel = "relationships";
const _rela = "relationship";
const _rem = "removed";
const _ren = "renamed";
const _rep = "replayed";
const _repl = "replace";
const _repo = "report";
const _res = "result";
const _resu = "results";
const _rev = "revision";
const _ri = "right";
const _ro = "role";
const _rol = "roles";
const _row = "rows";
const _rt = "rules_turtle";
const _ru = "rules";
const _s = "smithy.ts.sdk.synthetic.com.amazon.semanticcontext";
const _sA = "structuredAnswered";
const _sAk = "skippedAssets";
const _sAt = "startedAt";
const _sBA = "sourceBucketArn";
const _sC = "statusCode";
const _sCO = "subClassOf";
const _sCo = "sourceCount";
const _sCou = "sourceColumn";
const _sCp = "sparqlConfiguration";
const _sD = "servingDeployment";
const _sE = "scheduleExpression";
const _sEF = "schemaExcludeFilter";
const _sF = "schemaFilter";
const _sG = "segmentGroups";
const _sI = "segmentId";
const _sIo = "sourceId";
const _sJI = "scanJobId";
const _sK = "s3Key";
const _sL = "segmentLogic";
const _sLa = "sampleLimit";
const _sM = "summaryMessages";
const _sO = "skipOps";
const _sP = "s3Prefixes";
const _sPI = "sourceProposalId";
const _sPr = "s3Prefix";
const _sR = "sourceRegistry";
const _sS = "sampleSize";
const _sST = "shaclShapesTurtle";
const _sSTo = "sourceSubType";
const _sT = "sourceTable";
const _sTI = "sourceTableIdentity";
const _sTc = "scanType";
const _sTo = "sourceType";
const _sU = "sourceUrl";
const _sUO = "servesUnversionedOntology";
const _sUh = "shapeUri";
const _sUk = "skippedUnchanged";
const _sa = "sample";
const _sc = "scope";
const _se = "server";
const _seg = "segment";
const _segm = "segments";
const _sel = "selection";
const _seq = "seq";
const _ser = "serialization";
const _sev = "severity";
const _si = "similarity";
const _sk = "skipped";
const _so = "source";
const _sp = "sparql";
const _spa = "sparse";
const _spe = "spec";
const _sq = "sql";
const _sr = "source_registry";
const _st = "status";
const _st_ = "shapes_turtle";
const _st__ = "source_type";
const _sta = "stale";
const _star = "start";
const _sto = "store";
const _str = "structured";
const _stra = "strategy";
const _stu = "studio";
const _su = "summary";
const _sub = "subject";
const _sup = "superseded";
const _sy = "synonyms";
const _t = "truncated";
const _tA = "tableAllowlist";
const _tAa = "tablesApproved";
const _tAab = "tablesAdded";
const _tC = "totalClasses";
const _tCa = "tablesConsidered";
const _tCar = "targetColumn";
const _tCo = "totalCount";
const _tD = "tableDefinitions";
const _tDI = "targetDatasourceId";
const _tDP = "totalDatatypeProperties";
const _tDa = "tablesDiscovered";
const _tEF = "tableExcludeFilter";
const _tF = "tableFilter";
const _tFa = "tablesFailed";
const _tFab = "tableFields";
const _tI = "turnId";
const _tIa = "tableId";
const _tIo = "toIri";
const _tL = "tableLinks";
const _tM = "triplesMaps";
const _tMa = "tablesModified";
const _tMe = "technicalMetadata";
const _tMi = "timeoutMs";
const _tMr = "triplesMap";
const _tN = "tableName";
const _tOP = "totalObjectProperties";
const _tP = "tablesProcessed";
const _tR = "timeRange";
const _tRa = "tablesRemoved";
const _tRi = "tiersRun";
const _tT = "targetTable";
const _tTa = "tablesTotal";
const _tTr = "triggerType";
const _tWE = "tablesWithEvidence";
const _tWEa = "tablesWithoutEvidence";
const _ta = "target";
const _tab = "tables";
const _tabl = "table";
const _tag = "tags";
const _te = "text";
const _ter = "terms";
const _ti = "title";
const _tie = "tier";
const _tier = "tiers";
const _tim = "timezone";
const _to = "tool";
const _tot = "total";
const _tr = "triggers";
const _tu = "turn";
const _tur = "turtle";
const _ty = "type";
const _typ = "types";
const _u = "undone";
const _uA = "updatedAt";
const _uB = "updatedBy";
const _uBI = "useBatchInference";
const _uC = "unmappedClasses";
const _uI = "uploadId";
const _uP = "unmappedProperties";
const _uRI = "uploadRevisionId";
const _uU = "uploadUrl";
const _uUp = "uploadUrls";
const _un = "unchecked";
const _uni = "unit";
const _ur = "uri";
const _v = "value";
const _vC = "violationCount";
const _vH = "vkgHealth";
const _vHR = "vkgHealthReason";
const _vN = "vendorName";
const _vS = "vectorStore";
const _vSa = "valueSynonyms";
const _va = "values";
const _val = "valid";
const _vali = "validator";
const _valid = "validation";
const _ve = "version";
const _ver = "versions";
const _vi = "view";
const _w = "warnings";
const _wH = "workspaceHostname";
const _wM = "warningMessages";
const _wa = "warning";
const _war = "warehouse";
const _wi = "withheld";
const n0 = "com.amazon.semanticcontext.common";
const n1 = "com.amazon.semanticcontext.graphstudio";
const n2 = "com.amazon.semanticcontext.ontologygraph";
const n3 = "com.amazon.semanticcontext.grant";
const n4 = "com.amazon.semanticcontext.namespace";
const n5 = "com.amazon.semanticcontext.unifiedsources";
const n6 = "com.amazon.semanticcontext";
const n7 = "com.amazon.semanticcontext.metric";
const n8 = "com.amazon.semanticcontext.ontologyinduction";
const n9 = "com.amazon.semanticcontext.role";
const schema_1 = require("@smithy/core/schema");
const ControlPlaneServiceServiceException_1 = require("../models/ControlPlaneServiceServiceException");
const errors_1 = require("../models/errors");
const _s_registry = schema_1.TypeRegistry.for(_s);
exports.ControlPlaneServiceServiceException$ = [-3, _s, "ControlPlaneServiceServiceException", 0, [], []];
_s_registry.registerError(exports.ControlPlaneServiceServiceException$, ControlPlaneServiceServiceException_1.ControlPlaneServiceServiceException);
const n0_registry = schema_1.TypeRegistry.for(n0);
const n1_registry = schema_1.TypeRegistry.for(n1);
const n2_registry = schema_1.TypeRegistry.for(n2);
exports.AccessDeniedError$ = [-3, n0, _ADE,
    { [_e]: _c, [_hE]: 403 },
    [_m],
    [0], 1
];
n0_registry.registerError(exports.AccessDeniedError$, errors_1.AccessDeniedError);
exports.ConflictError$ = [-3, n0, _CE,
    { [_e]: _c, [_hE]: 409 },
    [_m, _co],
    [0, 0], 1
];
n0_registry.registerError(exports.ConflictError$, errors_1.ConflictError);
exports.InternalServerError$ = [-3, n0, _ISE,
    { [_e]: _se, [_hE]: 500 },
    [_m],
    [0], 1
];
n0_registry.registerError(exports.InternalServerError$, errors_1.InternalServerError);
exports.NotFoundError$ = [-3, n0, _NFE,
    { [_e]: _c, [_hE]: 404 },
    [_m],
    [0], 1
];
n0_registry.registerError(exports.NotFoundError$, errors_1.NotFoundError);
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
exports.StudioConflictError$ = [-3, n1, _SCE,
    { [_e]: _c, [_hE]: 409 },
    [_d],
    [() => exports.StudioConflictDetail$], 1
];
n1_registry.registerError(exports.StudioConflictError$, errors_1.StudioConflictError);
exports.StudioQueryFailedError$ = [-3, n1, _SQFE,
    { [_e]: _se, [_hE]: 502 },
    [_m],
    [0], 1
];
n1_registry.registerError(exports.StudioQueryFailedError$, errors_1.StudioQueryFailedError);
exports.StudioQueryTimeoutError$ = [-3, n1, _SQTE,
    { [_e]: _se, [_hE]: 504 },
    [_m],
    [0], 1
];
n1_registry.registerError(exports.StudioQueryTimeoutError$, errors_1.StudioQueryTimeoutError);
exports.BreakingMetricsConflictError$ = [-3, n2, _BMCE,
    { [_e]: _c, [_hE]: 409 },
    [_d],
    [() => exports.BreakingMetricsConflictDetail$], 1
];
n2_registry.registerError(exports.BreakingMetricsConflictError$, errors_1.BreakingMetricsConflictError);
exports.errorTypeRegistries = [
    _s_registry,
    n0_registry,
    n1_registry,
    n2_registry,
];
var PresignedUrl = [0, n0, _PU, 8, 0];
var GrantPrincipal = [0, n3, _GP, 8, 0];
var PrincipalId = [0, n3, _PI, 8, 0];
var OwnerEmail = [0, n4, _OE, 8, 0];
var ExternalId = [0, n5, _EI, 8, 0];
exports.GetSystemHealthOutput$ = [3, n6, _GSHO,
    0,
    [_st, _oI, _dy, _nK, _o],
    [0, () => exports.OntologyInductionHealth$, 0, 0, 0], 1
];
exports.HealthCheckOutput$ = [3, n6, _HCO,
    0,
    [_st],
    [0], 1
];
exports.OntologyInductionHealth$ = [3, n6, _OIH,
    0,
    [_gS, _vS, _bE, _dL],
    [0, 0, 0, 0]
];
exports.ValidationLoss$ = [3, n0, _VL,
    0,
    [_ob, _p, _rea, _m],
    [0, 0, 0, 0], 4
];
exports.ValidationRefusal$ = [3, n0, _VR,
    0,
    [_p, _co, _m],
    [0, 0, 0], 3
];
exports.CreateGrantInput$ = [3, n3, _CGI,
    0,
    [_nI, _b],
    [[0, 1], [() => exports.CreateGrantRequest$, 16]], 2
];
exports.CreateGrantOutput$ = [3, n3, _CGO,
    0,
    [_g],
    [[() => exports.GrantSummary$, 0]], 1
];
exports.CreateGrantRequest$ = [3, n3, _CGR,
    0,
    [_pT, _pI, _ro, _tA, _cD, _aM, _cT],
    [0, [() => PrincipalId, 0], 0, 64 | 0, [2, n3, _CD, 0, 0, 64 | 0], 64 | 0, [0, 4]], 3
];
exports.CreatePlatformGrantInput$ = [3, n3, _CPGI,
    0,
    [_b],
    [[() => exports.CreatePlatformGrantRequest$, 16]], 1
];
exports.CreatePlatformGrantOutput$ = [3, n3, _CPGO,
    0,
    [_g],
    [[() => exports.PlatformGrantSummary$, 0]], 1
];
exports.CreatePlatformGrantRequest$ = [3, n3, _CPGR,
    0,
    [_pT, _pI, _ro, _cT],
    [0, [() => PrincipalId, 0], 0, [0, 4]], 3
];
exports.DeleteGrantInput$ = [3, n3, _DGI,
    0,
    [_nI, _gI],
    [[0, 1], [0, 1]], 2
];
exports.DeleteGrantOutput$ = [3, n3, _DGO,
    0,
    [],
    []
];
exports.DeletePlatformGrantInput$ = [3, n3, _DPGI,
    0,
    [_gI],
    [[0, 1]], 1
];
exports.DeletePlatformGrantOutput$ = [3, n3, _DPGO,
    0,
    [],
    []
];
exports.GrantSummary$ = [3, n3, _GS,
    0,
    [_gI, _nI, _pT, _pI, _ro, _gB, _gA, _tA, _cD, _aM],
    [0, 0, 0, [() => GrantPrincipal, 0], 0, [() => GrantPrincipal, 0], 0, 64 | 0, [2, n3, _CD, 0, 0, 64 | 0], 64 | 0], 7
];
exports.ListNamespaceGrantsInput$ = [3, n3, _LNGI,
    0,
    [_nI, _nT, _mR, _pr],
    [[0, 1], [0, { [_hQ]: _nT }], [1, { [_hQ]: _mR }], [0, { [_hQ]: _pr }]], 1
];
exports.ListNamespaceGrantsOutput$ = [3, n3, _LNGO,
    0,
    [_gr, _nT],
    [[() => GrantSummaryList, 0], 0], 1
];
exports.ListPlatformGrantsInput$ = [3, n3, _LPGI,
    0,
    [_nT, _mR, _pr],
    [[0, { [_hQ]: _nT }], [1, { [_hQ]: _mR }], [0, { [_hQ]: _pr }]]
];
exports.ListPlatformGrantsOutput$ = [3, n3, _LPGO,
    0,
    [_gr, _nT],
    [[() => PlatformGrantSummaryList, 0], 0], 1
];
exports.ListPrincipalGrantsInput$ = [3, n3, _LPGIi,
    0,
    [_pI, _nT, _mR],
    [[() => PrincipalId, 1], [0, { [_hQ]: _nT }], [1, { [_hQ]: _mR }]], 1
];
exports.ListPrincipalGrantsOutput$ = [3, n3, _LPGOi,
    0,
    [_gr, _nT],
    [[() => GrantSummaryList, 0], 0], 1
];
exports.PlatformGrantSummary$ = [3, n3, _PGS,
    0,
    [_gI, _pT, _pI, _ro, _gB, _gA],
    [0, 0, [() => GrantPrincipal, 0], 0, [() => GrantPrincipal, 0], 0], 6
];
exports.ApplyStudioChangeSetInput$ = [3, n1, _ASCSI,
    0,
    [_nI, _pIr, _cSI, _eR, _oIp],
    [[0, 1], [0, 1], [0, 1], 1, 64 | 1], 4
];
exports.ApplyStudioChangeSetOutput$ = [3, n1, _ASCSO,
    0,
    [_rev, _dR, _w, _cr, _di, _cU, _cR, _cS, _wM],
    [1, 2, 64 | 0, 64 | 0, 15, 2, 2, () => exports.StudioChangeSet$, () => StudioMessageList], 8
];
exports.ApplyStudioChangesInput$ = [3, n1, _ASCI,
    0,
    [_nI, _pIr, _op, _eR, _dR],
    [[0, 1], [0, 1], 64 | 15, 1, 2], 4
];
exports.ApplyStudioChangesOutput$ = [3, n1, _ASCO,
    0,
    [_rev, _dR, _w, _cr, _di, _cU, _cR, _wM],
    [1, 2, 64 | 0, 64 | 0, 15, 2, 2, () => StudioMessageList], 7
];
exports.CheckStudioQuestionInput$ = [3, n1, _CSQI,
    0,
    [_nI, _pIr, _qI],
    [[0, 1], [0, 1], [0, 1]], 3
];
exports.CheckStudioQuestionOutput$ = [3, n1, _CSQO,
    0,
    [_tI, _seq],
    [0, 1], 2
];
exports.DeleteStudioQuestionInput$ = [3, n1, _DSQI,
    0,
    [_nI, _qI],
    [[0, 1], [0, 1]], 2
];
exports.DeleteStudioQuestionOutput$ = [3, n1, _DSQO,
    0,
    [],
    []
];
exports.DiscardStudioChangeSetInput$ = [3, n1, _DSCSI,
    0,
    [_nI, _pIr, _cSI],
    [[0, 1], [0, 1], [0, 1]], 3
];
exports.DiscardStudioChangeSetOutput$ = [3, n1, _DSCSO,
    0,
    [_cSI, _st, _cRr, _ra, _op, _su, _w, _tI, _cA, _cB, _rW, _sM, _wM, _dC, _aR, _aOI, _aB, _aA, _dB, _dA, _sta],
    [0, 0, 1, 0, 64 | 15, 64 | 0, 64 | 0, 0, 0, 0, 2, () => StudioMessageList, () => StudioMessageList, 15, 1, 64 | 1, 0, 0, 0, 0, () => exports.StudioChangeSetStale$], 7
];
exports.GetStudioAcceptPreviewInput$ = [3, n1, _GSAPI,
    0,
    [_nI, _pIr],
    [[0, 1], [0, 1]], 2
];
exports.GetStudioAcceptPreviewOutput$ = [3, n1, _GSAPO,
    0,
    [_rev, _rR, _di, _ren, _bM, _str, _q, _bV, _hV, _bMH, _bMEC, _bME],
    [1, 2, 15, () => StudioRenameList, () => BreakingMetricList, () => exports.StudioStructuredCheck$, () => exports.StudioQuestionCoverage$, 1, 1, 2, 0, 0], 7
];
exports.GetStudioChecksInput$ = [3, n1, _GSCI,
    0,
    [_nI, _pIr],
    [[0, 1], [0, 1]], 2
];
exports.GetStudioChecksOutput$ = [3, n1, _GSCO,
    0,
    [_rev, _i, _str, _da, _ru],
    [1, () => exports.StudioInstantChecks$, () => exports.StudioStructuredCheck$, () => exports.StudioDataChecks$, () => exports.StudioRulesCheck$], 4
];
exports.GetStudioDraftInput$ = [3, n1, _GSDI,
    0,
    [_nI, _pIr],
    [[0, 1], [0, 1]], 2
];
exports.GetStudioDraftOutput$ = [3, n1, _GSDO,
    0,
    [_pIr, _st, _ed, _rev, _rR, _oIn, _cou, _cU, _cR, _oA, _oB, _uA, _uB, _bV, _hV],
    [0, 0, 2, 1, 2, 0, () => exports.StudioDraftCounts$, 2, 2, 0, 0, 0, 0, 1, 1], 13
];
exports.GetStudioGraphInput$ = [3, n1, _GSGI,
    0,
    [_nI, _pIr, _f],
    [[0, 1], [0, 1], [0, { [_hQ]: _f }]], 2
];
exports.GetStudioGraphOutput$ = [3, n1, _GSGO,
    0,
    [_rev, _mo, _tC, _t, _n, _edg, _f],
    [1, 0, 1, 2, () => StudioGraphNodeList, () => StudioGraphEdgeList, 0], 6
];
exports.GetStudioTermInput$ = [3, n1, _GSTI,
    0,
    [_nI, _pIr, _ir],
    [[0, 1], [0, 1], [0, { [_hQ]: _ir }]], 3
];
exports.GetStudioTermOutput$ = [3, n1, _GSTO,
    0,
    [_ir, _k, _la, _lab, _aL, _com, _ed, _ma, _pa, _ch, _mat, _pro, _do, _ran, _sA],
    [0, 0, 0, () => StudioLabelList, 64 | 0, 0, 2, () => StudioMappingList, () => StudioTermRefList, () => StudioTermRefList, () => StudioMatchList, () => StudioTermPropertyList, () => StudioTermRefList, () => StudioTermRefList, 2], 8
];
exports.ListStudioChangeSetsInput$ = [3, n1, _LSCSI,
    0,
    [_nI, _pIr, _st, _nT, _mR],
    [[0, 1], [0, 1], [0, { [_hQ]: _st }], [0, { [_hQ]: _nT }], [1, { [_hQ]: _mR }]], 2
];
exports.ListStudioChangeSetsOutput$ = [3, n1, _LSCSO,
    0,
    [_rev, _cSh, _nT],
    [1, () => StudioChangeSetList, 0], 2
];
exports.ListStudioEventsInput$ = [3, n1, _LSEI,
    0,
    [_nI, _pIr, _a, _li],
    [[0, 1], [0, 1], [1, { [_hQ]: _a }], [1, { [_hQ]: _li }]], 2
];
exports.ListStudioEventsOutput$ = [3, n1, _LSEO,
    0,
    [_ev, _lS, _mor, _tu],
    [() => StudioChatEventList, 1, 2, () => exports.StudioTurn$], 3
];
exports.ListStudioHistoryInput$ = [3, n1, _LSHI,
    0,
    [_nI, _pIr, _nT, _mR],
    [[0, 1], [0, 1], [0, { [_hQ]: _nT }], [1, { [_hQ]: _mR }]], 2
];
exports.ListStudioHistoryOutput$ = [3, n1, _LSHO,
    0,
    [_rev, _en, _cU, _cR, _nT],
    [1, () => StudioHistoryEntryList, 2, 2, 0], 4
];
exports.ListStudioQuestionsInput$ = [3, n1, _LSQI,
    0,
    [_nI, _nT, _mR],
    [[0, 1], [0, { [_hQ]: _nT }], [1, { [_hQ]: _mR }]], 1
];
exports.ListStudioQuestionsOutput$ = [3, n1, _LSQO,
    0,
    [_q, _nT],
    [[() => StudioQuestionList, 0], 0], 1
];
exports.OpenStudioDraftInput$ = [3, n1, _OSDI,
    0,
    [_nI, _pIr],
    [[0, 1], [0, 1]], 2
];
exports.OpenStudioDraftOutput$ = [3, n1, _OSDO,
    0,
    [_pIr, _st, _ed, _rev, _rR, _oIn, _cou, _cU, _cR, _oA, _oB, _uA, _uB, _bV, _hV],
    [0, 0, 2, 1, 2, 0, () => exports.StudioDraftCounts$, 2, 2, 0, 0, 0, 0, 1, 1], 13
];
exports.PreviewStudioChangeSetInput$ = [3, n1, _PSCSI,
    0,
    [_nI, _pIr, _cSI, _oIp, _f],
    [[0, 1], [0, 1], [0, 1], [0, { [_hQ]: _oIp }], [0, { [_hQ]: _f }]], 3
];
exports.PreviewStudioChangeSetOutput$ = [3, n1, _PSCSO,
    0,
    [_rev, _cSI, _oIp, _ap, _w, _cr, _e, _di, _gra],
    [1, 0, 64 | 1, 2, 64 | 0, 64 | 0, () => exports.StudioPreviewError$, 15, () => exports.StudioPreviewGraph$], 6
];
exports.PutStudioQuestionInput$ = [3, n1, _PSQI,
    0,
    [_nI, _qI, _te, _ex],
    [[0, 1], [0, 1], 0, 0], 3
];
exports.PutStudioQuestionOutput$ = [3, n1, _PSQO,
    0,
    [_qI, _te, _ex, _lC, _cA, _uA, _uB],
    [0, 0, 0, [() => exports.StudioQuestionCheck$, 0], 0, 0, 0], 2
];
exports.RebaseStudioDraftInput$ = [3, n1, _RSDI,
    0,
    [_nI, _pIr, _eR, _sO],
    [[0, 1], [0, 1], 1, 64 | 0], 3
];
exports.RebaseStudioDraftOutput$ = [3, n1, _RSDO,
    0,
    [_rev, _rep, _sk, _cU, _cR, _bV],
    [1, 1, 64 | 0, 2, 2, 1], 5
];
exports.RedoStudioChangeInput$ = [3, n1, _RSCI,
    0,
    [_nI, _pIr, _eR],
    [[0, 1], [0, 1], 1], 3
];
exports.RedoStudioChangeOutput$ = [3, n1, _RSCO,
    0,
    [_rev, _dR, _w, _cr, _di, _cU, _cR, _wM],
    [1, 2, 64 | 0, 64 | 0, 15, 2, 2, () => StudioMessageList], 7
];
exports.RunStudioQueryInput$ = [3, n1, _RSQI,
    0,
    [_nI, _pIr, _lan, _ta, _qu],
    [[0, 1], [0, 1], 0, 0, 0], 5
];
exports.RunStudioQueryOutput$ = [3, n1, _RSQO,
    0,
    [_lan, _ta, _rev, _fo, _col, _row, _rC, _t, _eM],
    [0, 0, 1, 0, 64 | 0, [() => StudioQueryRowList, 0], 1, 2, 1], 9
];
exports.SearchStudioTermsInput$ = [3, n1, _SSTI,
    0,
    [_nI, _pIr, _q_, _k, _li],
    [[0, 1], [0, 1], [0, { [_hQ]: _q_ }], [0, { [_hQ]: _k }], [1, { [_hQ]: _li }]], 3
];
exports.SearchStudioTermsOutput$ = [3, n1, _SSTO,
    0,
    [_rev, _ter],
    [1, () => StudioTermHitList], 2
];
exports.SendStudioMessageInput$ = [3, n1, _SSMI,
    0,
    [_nI, _pIr, _te, _sel, _cT],
    [[0, 1], [0, 1], 0, 64 | 0, [0, 4]], 3
];
exports.SendStudioMessageOutput$ = [3, n1, _SSMO,
    0,
    [_tI, _seq],
    [0, 1], 2
];
exports.StudioAttribute$ = [3, n1, _SA,
    0,
    [_ir, _la, _ran],
    [0, 0, 0], 2
];
exports.StudioChangeSet$ = [3, n1, _SCS,
    0,
    [_cSI, _st, _cRr, _ra, _op, _su, _w, _tI, _cA, _cB, _rW, _sM, _wM, _dC, _aR, _aOI, _aB, _aA, _dB, _dA, _sta],
    [0, 0, 1, 0, 64 | 15, 64 | 0, 64 | 0, 0, 0, 0, 2, () => StudioMessageList, () => StudioMessageList, 15, 1, 64 | 1, 0, 0, 0, 0, () => exports.StudioChangeSetStale$], 7
];
exports.StudioChangeSetStale$ = [3, n1, _SCSS,
    0,
    [_rev, _m, _oIpn],
    [1, 0, 1], 3
];
exports.StudioChatEvent$ = [3, n1, _SCEt,
    0,
    [_seq, _tI, _ty, _at, _te, _au, _sel, _to, _in, _st, _su, _cSI, _oS, _oSM, _m, _mC, _lan, _ta, _qu, _rC, _q, _wi],
    [1, 0, 0, 0, 0, 0, () => StudioSelectedTermList, 0, 0, 0, 0, 0, 64 | 0, () => StudioMessageList, 0, 0, 0, 0, 0, 1, () => StudioSuggestedQuestionList, 2], 3
];
exports.StudioConflictDetail$ = [3, n1, _SCD,
    0,
    [_co, _m, _rev, _st, _oIpn, _fa, _tI, _bV, _hV],
    [0, 0, 1, 0, 1, () => StudioRebaseFailureList, 0, 1, 1], 2
];
exports.StudioDataChecks$ = [3, n1, _SDC,
    0,
    [_tab, _me],
    [() => exports.StudioTablesCheck$, () => exports.StudioMetricsCheck$], 2
];
exports.StudioDraftCounts$ = [3, n1, _SDCt,
    0,
    [_cl, _oP, _dP, _tM],
    [1, 1, 1, 1], 4
];
exports.StudioFinding$ = [3, n1, _SF,
    0,
    [_co, _sev, _m, _mC, _mP, _iri],
    [0, 0, 0, 0, 128 | 0, 64 | 0], 6
];
exports.StudioFindingCounts$ = [3, n1, _SFC,
    0,
    [_e, _wa, _inf],
    [1, 1, 1], 3
];
exports.StudioGraphEdge$ = [3, n1, _SGE,
    0,
    [_id, _k, _so, _ta, _ir, _la],
    [0, 0, 0, 0, 0, 0], 4
];
exports.StudioGraphNode$ = [3, n1, _SGN,
    0,
    [_ir, _la, _gro, _ed, _att, _aC],
    [0, 0, 2, 2, () => StudioAttributeList, 1], 6
];
exports.StudioHistoryEntry$ = [3, n1, _SHE,
    0,
    [_rev, _k, _so, _su, _oC, _w, _ac, _u, _ra, _rW, _cSI, _au, _at, _sM, _ta, _wM],
    [1, 0, 0, 64 | 0, 1, 64 | 0, 2, 2, 0, 2, 0, 0, 0, () => StudioMessageList, 1, () => StudioMessageList], 8
];
exports.StudioInstantChecks$ = [3, n1, _SIC,
    0,
    [_fi, _cou, _t],
    [() => StudioFindingList, () => exports.StudioFindingCounts$, 2], 3
];
exports.StudioLabel$ = [3, n1, _SL,
    0,
    [_v, _lang],
    [0, 0], 1
];
exports.StudioMapping$ = [3, n1, _SM,
    0,
    [_tMr, _tabl, _colu, _pTM],
    [0, 0, 0, 0]
];
exports.StudioMatch$ = [3, n1, _SMt,
    0,
    [_ta, _k],
    [0, 0], 2
];
exports.StudioMessage$ = [3, n1, _SMtu,
    0,
    [_co, _par],
    [0, 128 | 0], 2
];
exports.StudioMetricsCheck$ = [3, n1, _SMC,
    0,
    [_br, _h, _e, _eC],
    [() => BreakingMetricList, 2, 0, 0]
];
exports.StudioPreviewEdge$ = [3, n1, _SPE,
    0,
    [_id, _k, _so, _ta, _ir, _la, _pre],
    [0, 0, 0, 0, 0, 0, 0], 4
];
exports.StudioPreviewError$ = [3, n1, _SPEt,
    0,
    [_m, _oIpn],
    [0, 1], 2
];
exports.StudioPreviewGraph$ = [3, n1, _SPG,
    0,
    [_rev, _mo, _tC, _t, _n, _edg, _f],
    [1, 0, 1, 2, () => StudioPreviewNodeList, () => StudioPreviewEdgeList, 0], 6
];
exports.StudioPreviewNode$ = [3, n1, _SPN,
    0,
    [_ir, _la, _gro, _ed, _att, _aC, _pre],
    [0, 0, 2, 2, () => StudioAttributeList, 1, 0], 6
];
exports.StudioQueryCell$ = [3, n1, _SQC,
    0,
    [_ty, _v, _dat, _lang],
    [0, 0, 0, 0], 2
];
exports.StudioQuestion$ = [3, n1, _SQ,
    0,
    [_qI, _te, _ex, _lC, _cA, _uA, _uB],
    [0, 0, 0, [() => exports.StudioQuestionCheck$, 0], 0, 0, 0], 2
];
exports.StudioQuestionCheck$ = [3, n1, _SQCt,
    0,
    [_pIr, _rev, _st, _rC, _sa, _cAh, _qu, _t, _exp, _cSI, _wi],
    [0, 1, 0, 1, [() => StudioQueryRowList, 0], 0, 0, 2, 0, 0, 2], 6
];
exports.StudioQuestionCoverage$ = [3, n1, _SQCtu,
    0,
    [_tot, _an, _expr, _nE, _un],
    [1, 1, 1, 1, 1], 5
];
exports.StudioRebaseFailure$ = [3, n1, _SRF,
    0,
    [_oIpd, _op_, _e],
    [0, 15, 0], 3
];
exports.StudioRename$ = [3, n1, _SR,
    0,
    [_fI, _tIo, _k],
    [0, 0, 0], 3
];
exports.StudioRuleAttribute$ = [3, n1, _SRA,
    0,
    [_ir, _la, _dat, _ran],
    [0, 0, 0, 0], 4
];
exports.StudioRuleFinding$ = [3, n1, _SRFt,
    0,
    [_rI, _na, _ter, _att],
    [0, 0, () => StudioRuleTermList, () => StudioRuleAttributeList], 2
];
exports.StudioRuleGroup$ = [3, n1, _SRG,
    0,
    [_coun, _ru],
    [1, () => StudioRuleFindingList], 2
];
exports.StudioRulesCheck$ = [3, n1, _SRC,
    0,
    [_ac, _rem, _ren, _data, _e, _eC],
    [1, () => exports.StudioRuleGroup$, () => exports.StudioRuleGroup$, () => exports.StudioRuleGroup$, 0, 0]
];
exports.StudioRuleTerm$ = [3, n1, _SRT,
    0,
    [_ir, _la, _nIe],
    [0, 0, 0], 1
];
exports.StudioSelectedTerm$ = [3, n1, _SST,
    0,
    [_ir, _la, _k],
    [0, 0, 0], 3
];
exports.StudioStructuredCheck$ = [3, n1, _SSC,
    0,
    [_uC, _uP, _lD, _mTC, _rMC, _rMP, _mNT, _e, _eC],
    [() => exports.StudioStructuredGroup$, () => exports.StudioStructuredGroup$, () => exports.StudioStructuredGroup$, () => exports.StudioStructuredGroup$, () => exports.StudioStructuredGroup$, () => exports.StudioStructuredGroup$, 2, 0, 0], 7
];
exports.StudioStructuredGroup$ = [3, n1, _SSG,
    0,
    [_coun, _ter],
    [1, () => StudioStructuredTermList], 2
];
exports.StudioStructuredTerm$ = [3, n1, _SSTt,
    0,
    [_ir, _la, _dI, _pN, _tab],
    [0, 0, 0, 0, 64 | 0], 2
];
exports.StudioSuggestedQuestion$ = [3, n1, _SSQ,
    0,
    [_te, _ex],
    [0, 0], 1
];
exports.StudioTablesCheck$ = [3, n1, _STC,
    0,
    [_che, _mi, _mCi, _e, _eC],
    [2, 64 | 0, () => MissingMappedColumnList, 0, 0]
];
exports.StudioTermHit$ = [3, n1, _STH,
    0,
    [_ir, _la, _k],
    [0, 0, 0], 3
];
exports.StudioTermProperty$ = [3, n1, _STP,
    0,
    [_ir, _la, _k, _dir, _oD, _ot, _oL],
    [0, 0, 0, 0, 2, 0, 0], 5
];
exports.StudioTermRef$ = [3, n1, _STR,
    0,
    [_ir, _la, _de],
    [0, 0, 2], 3
];
exports.StudioTurn$ = [3, n1, _ST,
    0,
    [_tI, _st, _au, _sAt, _eA],
    [0, 0, 0, 0, 0], 2
];
exports.SuggestStudioQuestionsInput$ = [3, n1, _SSQI,
    0,
    [_nI, _pIr],
    [[0, 1], [0, 1]], 2
];
exports.SuggestStudioQuestionsOutput$ = [3, n1, _SSQO,
    0,
    [_tI, _seq],
    [0, 1], 2
];
exports.UndoStudioChangeInput$ = [3, n1, _USCI,
    0,
    [_nI, _pIr, _eR],
    [[0, 1], [0, 1], 1], 3
];
exports.UndoStudioChangeOutput$ = [3, n1, _USCO,
    0,
    [_rev, _dR, _w, _cr, _di, _cU, _cR, _wM],
    [1, 2, 64 | 0, 64 | 0, 15, 2, 2, () => StudioMessageList], 7
];
exports.AggregateFilter$ = [3, n7, _AF,
    0,
    [_seg, _va],
    [0, 128 | 0], 1
];
exports.BulkDeleteFilter$ = [3, n7, _BDF,
    0,
    [_dSI, _sT, _nP],
    [0, 0, 0]
];
exports.BulkDeleteMetricsInput$ = [3, n7, _BDMI,
    0,
    [_nI, _nam, _fil, _dAe, _vi],
    [[0, 1], 64 | 0, () => exports.BulkDeleteFilter$, 2, [0, { [_hQ]: _vi }]], 1
];
exports.BulkDeleteMetricsOutput$ = [3, n7, _BDMO,
    0,
    [_del, _nF],
    [1, 64 | 0], 1
];
exports.CoaNativeImportReport$ = [3, n7, _CNIR,
    0,
    [_im, _ref, _lo, _w],
    [1, 64 | 15, 64 | 15, () => InterchangeReportList], 3
];
exports.CompileMetricsInput$ = [3, n7, _CMI,
    0,
    [_ent, _nI, _segm, _me, _read, _gBr, _filt, _tR, _oBr, _li, _mM, _eMR, _sL, _sG],
    [0, [0, 1], () => EvaluateSegmentList, 64 | 0, 0, () => EvaluateGroupByList, () => EvaluateFilterList, () => exports.EvaluateTimeRange$, 64 | 0, 1, 1, 128 | 1, 0, () => EvaluateSegmentGroupList], 2
];
exports.CompileMetricsOutput$ = [3, n7, _CMO,
    0,
    [_st, _co, _m, _pV, _lan, _dia, _dSI, _qu, _w],
    [0, 0, 0, 0, 0, 0, 0, 0, () => EvaluateWarningList], 1
];
exports.CreateMetricInput$ = [3, n7, _CMIr,
    0,
    [_nI, _na, _des, _dSI, _sT, _la, _expre, _dTG, _uni, _rT, _aCi, _oCn, _fr, _cT],
    [[0, 1], 0, 0, 0, 0, 0, () => exports.MetricExpression$, 0, 0, 0, () => exports.MetricAiContext$, 64 | 0, () => exports.FragmentSpec$, [0, 4]], 5
];
exports.CreateMetricOutput$ = [3, n7, _CMOr,
    0,
    [_met, _mod, _w],
    [() => exports.MetricDefinition$, () => exports.Metric$, () => ValidationWarningList]
];
exports.DeleteMetricInput$ = [3, n7, _DMI,
    0,
    [_nI, _na, _vi],
    [[0, 1], [0, 1], [0, { [_hQ]: _vi }]], 2
];
exports.DeleteSegmentInput$ = [3, n7, _DSI,
    0,
    [_nI, _sI],
    [[0, 1], [0, 1]], 2
];
exports.EvaluateCatalogEntity$ = [3, n7, _ECE,
    0,
    [_eI, _na, _dim, _ide, _matc],
    [0, 0, 64 | 0, 15, 15], 3
];
exports.EvaluateCatalogFilterField$ = [3, n7, _ECFF,
    0,
    [_mI, _eI, _fie, _eCn],
    [0, 0, 0, 0], 4
];
exports.EvaluateColumn$ = [3, n7, _EC,
    0,
    [_na, _ro, _dat],
    [0, 0, 0], 3
];
exports.EvaluateFilter$ = [3, n7, _EF,
    0,
    [_dime, _ope, _va, _fie, _op_, _v],
    [0, 0, 64 | 15, 0, 0, 15]
];
exports.EvaluateGroup$ = [3, n7, _EG,
    0,
    [_ke, _v],
    [15, 15], 2
];
exports.EvaluateGroupBy$ = [3, n7, _EGB,
    0,
    [_fie, _grai],
    [0, 0], 1
];
exports.EvaluateMetricsInput$ = [3, n7, _EMI,
    0,
    [_ent, _nI, _segm, _me, _read, _gBr, _filt, _tR, _oBr, _li, _mM, _eMR, _sL, _sG, _tMi],
    [0, [0, 1], () => EvaluateSegmentList, 64 | 0, 0, () => EvaluateGroupByList, () => EvaluateFilterList, () => exports.EvaluateTimeRange$, 64 | 0, 1, 1, 128 | 1, 0, () => EvaluateSegmentGroupList, 1], 2
];
exports.EvaluateMetricsOutput$ = [3, n7, _EMO,
    0,
    [_st, _aE, _co, _m, _v, _grou, _ov, _grai, _rRe, _qu, _pV, _rCe, _mem, _col, _row, _w],
    [0, 1, 0, 0, 15, () => EvaluateGroupList, 2, 0, () => exports.EvaluateResolvedRange$, 0, 0, 0, 64 | 15, () => EvaluateColumnList, [1, n7, _ERL, 0, 64 | 15], () => EvaluateWarningList], 2
];
exports.EvaluateResolvedRange$ = [3, n7, _ERR,
    0,
    [_star, _end],
    [0, 0], 2
];
exports.EvaluateSegment$ = [3, n7, _ES,
    0,
    [_seg, _pres, _par, _po, _eR],
    [0, 0, 128 | 15, 0, 1], 1
];
exports.EvaluateSegmentGroup$ = [3, n7, _ESG,
    0,
    [_log, _segm],
    [0, () => EvaluateSegmentList], 2
];
exports.EvaluateTimeRange$ = [3, n7, _ETR,
    0,
    [_star, _end, _pe, _bP, _refe, _ca],
    [0, 0, 0, 0, 0, 0]
];
exports.EvaluateWarning$ = [3, n7, _EW,
    0,
    [_co, _met, _m],
    [0, 0, 0], 3
];
exports.ExportMetricsInput$ = [3, n7, _EMIx,
    0,
    [_nI, _dF, _for, _ser, _fM, _k, _ke, _na, _nam, _dSI],
    [[0, 1], [0, { [_hQ]: _dF }], [0, { [_hQ]: _for }], [0, { [_hQ]: _as }], [2, { [_hQ]: _fM }], [0, { [_hQ]: _k }], [0, { [_hQ]: _ke }], [0, { [_hQ]: _na }], [64 | 0, { [_hQ]: _nam }], [0, { [_hQ]: _dSI }]], 2
];
exports.ExportMetricsOutput$ = [3, n7, _EMOx,
    0,
    [_dF, _con, _dU, _eIx, _conv, _l, _wi],
    [0, 0, [() => PresignedUrl, 0], 1, () => InterchangeReportList, () => InterchangeReportList, 1], 1
];
exports.ExportOsiInput$ = [3, n7, _EOI,
    0,
    [_nI, _for, _nam],
    [[0, 1], [0, { [_hQ]: _for }], [64 | 0, { [_hQ]: _nam }]], 1
];
exports.ExportOsiOutput$ = [3, n7, _EOO,
    0,
    [_con, _dU, _eIx, _l, _wi],
    [0, [() => PresignedUrl, 0], 1, () => InterchangeReportList, 1]
];
exports.FragmentSpec$ = [3, n7, _FS,
    0,
    [_mK, _j, _filt, _para, _prese, _dim, _dJ, _sub, _nu, _mea],
    [0, () => MetricJoinList, () => MetricFilterList, () => MetricParameterList, [2, n7, _PM, 0, 0, 128 | 0], 128 | 0, () => DimensionJoinMap, 64 | 0, 64 | 0, () => MetricMeasureList], 1
];
exports.GetEvaluateCatalogInput$ = [3, n7, _GECI,
    0,
    [_nI],
    [[0, 1]], 1
];
exports.GetEvaluateCatalogOutput$ = [3, n7, _GECO,
    0,
    [_enti, _segm, _me, _datas, _rel, _mFF, _w],
    [() => EvaluateCatalogEntityList, 64 | 15, 64 | 15, 64 | 15, 64 | 15, () => EvaluateCatalogFilterFieldList, () => EvaluateWarningList], 3
];
exports.GetImportJobInput$ = [3, n7, _GIJI,
    0,
    [_nI, _jI],
    [[0, 1], [0, 1]], 2
];
exports.GetMetricInput$ = [3, n7, _GMI,
    0,
    [_nI, _na, _vi],
    [[0, 1], [0, 1], [0, { [_hQ]: _vi }]], 2
];
exports.GetMetricOutput$ = [3, n7, _GMO,
    0,
    [_met, _mod],
    [() => exports.MetricDefinition$, () => exports.Metric$]
];
exports.GetOsiUploadUrlInput$ = [3, n7, _GOUUI,
    0,
    [_nI, _file],
    [[0, 1], 0], 2
];
exports.GetOsiUploadUrlOutput$ = [3, n7, _GOUUO,
    0,
    [_uU, _sK, _eIx],
    [[() => PresignedUrl, 0], 0, 1], 3
];
exports.GetSegmentInput$ = [3, n7, _GSI,
    0,
    [_nI, _sI],
    [[0, 1], [0, 1]], 2
];
exports.GetSegmentOutput$ = [3, n7, _GSO,
    0,
    [_seg],
    [() => exports.SegmentDescription$], 1
];
exports.GovernedDocumentsImportReport$ = [3, n7, _GDIR,
    0,
    [_im, _ref],
    [1, 64 | 15], 2
];
exports.ImportJobOutput$ = [3, n7, _IJO,
    0,
    [_jI, _st, _mT, _mPe, _mCe, _mU, _er, _w],
    [0, 0, 1, 1, 1, 1, 64 | 0, 64 | 0], 6
];
exports.ImportMetricsInput$ = [3, n7, _IMI,
    0,
    [_nI, _dF, _con, _sK, _doc, _lo, _dSI, _repl, _aLc, _dR, _cT],
    [[0, 1], 0, 0, 0, 64 | 15, 64 | 15, 0, 2, 2, 2, 0], 2
];
exports.ImportMetricsOutput$ = [3, n7, _IMO,
    0,
    [_dF, _res, _sC],
    [0, () => exports.MetricImportResult$, [1, 32]], 2
];
exports.ImportOsiInput$ = [3, n7, _IOI,
    0,
    [_nI, _con, _sK, _cT],
    [[0, 1], 0, 0, [0, 4]], 1
];
exports.ImportOsiOutput$ = [3, n7, _IOO,
    0,
    [_dRa, _mCe, _mU, _w, _jI, _st],
    [1, 1, 1, 64 | 0, 0, 0], 3
];
exports.InterchangeCarriedItem$ = [3, n7, _ICI,
    0,
    [_ob, _vN],
    [0, 0], 2
];
exports.InterchangeReportItem$ = [3, n7, _IRI,
    0,
    [_ob, _p, _rea, _m],
    [0, 0, 0, 0], 4
];
exports.JoinOn$ = [3, n7, _JO,
    0,
    [_le, _ri],
    [0, 0], 2
];
exports.ListMetricsInput$ = [3, n7, _LMI,
    0,
    [_nI, _nT, _mR, _dSI, _sT, _vi],
    [[0, 1], [0, { [_hQ]: _nT }], [1, { [_hQ]: _mR }], [0, { [_hQ]: _dSI }], [0, { [_hQ]: _sT }], [0, { [_hQ]: _vi }]], 1
];
exports.ListMetricsOutput$ = [3, n7, _LMO,
    0,
    [_nT, _me, _mode],
    [0, () => MetricDefinitionList, () => MetricList]
];
exports.ListSegmentsInput$ = [3, n7, _LSI,
    0,
    [_nI, _nT, _mR],
    [[0, 1], [0, { [_hQ]: _nT }], [1, { [_hQ]: _mR }]], 1
];
exports.ListSegmentsOutput$ = [3, n7, _LSO,
    0,
    [_segm, _nT],
    [() => SegmentDescriptionList, 0], 1
];
exports.Metric$ = [3, n7, _M,
    0,
    [_mI, _na, _k, _rev, _la, _des, _uni, _rT, _dTG, _aCi, _oCn, _dBe, _eF, _sq, _sp, _fr, _ag],
    [0, 0, 0, 1, 0, 0, 0, 0, 0, () => exports.MetricAiContext$, 64 | 0, 0, 0, () => exports.MetricSqlBody$, () => exports.MetricSparqlBody$, () => exports.MetricFragmentBody$, () => exports.MetricAggregateBody$], 4
];
exports.MetricAggregateBody$ = [3, n7, _MAB,
    0,
    [_meas, _datase, _filt, _aD],
    [() => exports.MetricAggregateMeasure$, 0, () => AggregateFilterList, 64 | 0], 1
];
exports.MetricAggregateMeasure$ = [3, n7, _MAM,
    0,
    [_agg, _fie],
    [0, 0], 1
];
exports.MetricAiContext$ = [3, n7, _MAC,
    0,
    [_sy, _ins, _exa],
    [64 | 0, 0, 64 | 0]
];
exports.MetricDefinition$ = [3, n7, _MD,
    0,
    [_na, _des, _expre, _dSI, _sT, _mI, _nI, _la, _dTG, _uni, _rT, _aCi, _oCn, _dBe, _eF],
    [0, 0, () => exports.MetricExpression$, 0, 0, 0, 0, 0, 0, 0, 0, () => exports.MetricAiContext$, 64 | 0, 0, 0], 5
];
exports.MetricDialect$ = [3, n7, _MDe,
    0,
    [_dia, _expre],
    [0, 0], 2
];
exports.MetricExpression$ = [3, n7, _ME,
    0,
    [_dial],
    [() => MetricDialectList], 1
];
exports.MetricFilter$ = [3, n7, _MF,
    0,
    [_colu, _op_, _param, _v],
    [0, 0, 0, 0], 2
];
exports.MetricFragmentBody$ = [3, n7, _MFB,
    0,
    [_dSI, _spe, _sT],
    [0, () => exports.FragmentSpec$, 0], 1
];
exports.MetricImportValidationReport$ = [3, n7, _MIVR,
    0,
    [_val, _co, _m, _p, _r, _re, _l, _w],
    [2, 0, 0, 0, 0, () => ValidationRefusalList, () => ValidationLossList, () => InterchangeReportList], 1
];
exports.MetricJoin$ = [3, n7, _MJ,
    0,
    [_tabl, _al, _on, _rela],
    [0, 0, () => JoinOnList, 0], 3
];
exports.MetricMeasure$ = [3, n7, _MM,
    0,
    [_na, _agg, _j, _colu, _para, _filt],
    [0, 0, () => MetricJoinList, 0, () => MetricParameterList, () => MetricFilterList], 2
];
exports.MetricParameter$ = [3, n7, _MP,
    0,
    [_na, _ty, _dV, _min, _max, _aV, _eCn, _oWN],
    [0, 0, 0, 1, 1, 64 | 0, 0, 2], 2
];
exports.MetricRecordsImportReport$ = [3, n7, _MRIR,
    0,
    [_cr, _w],
    [64 | 0, () => InterchangeReportList], 2
];
exports.MetricSparqlBody$ = [3, n7, _MSB,
    0,
    [_dSI, _qu],
    [0, 0], 1
];
exports.MetricSqlBody$ = [3, n7, _MSBe,
    0,
    [_dSI, _expre, _sT],
    [0, () => exports.MetricExpression$, 0], 1
];
exports.OssieImportReport$ = [3, n7, _OIR,
    0,
    [_im, _ref, _car, _conv, _l],
    [1, 64 | 15, () => InterchangeCarriedList, () => InterchangeReportList, () => InterchangeReportList], 5
];
exports.SegmentDescription$ = [3, n7, _SD,
    0,
    [_sI, _na, _rev, _para, _prese, _ent, _ab, _des, _matc],
    [0, 0, 1, () => SegmentParameterList, () => SegmentPresetList, 0, 0, 0, () => exports.SegmentMatching$], 5
];
exports.SegmentMatching$ = [3, n7, _SMe,
    0,
    [_tr, _sy],
    [64 | 0, 64 | 0]
];
exports.SegmentParameter$ = [3, n7, _SP,
    0,
    [_na, _ty, _min, _max, _def, _aV, _eCn, _ope, _oO, _vSa],
    [0, 0, 0, 0, 0, 64 | 0, 0, 0, 2, 128 | 0], 2
];
exports.SegmentPreset$ = [3, n7, _SPe,
    0,
    [_na, _va],
    [0, 128 | 0], 2
];
exports.UpdateMetricInput$ = [3, n7, _UMI,
    0,
    [_nI, _na, _des, _dSI, _sT, _vi, _la, _expre, _dTG, _uni, _rT, _aCi, _oCn, _fr],
    [[0, 1], [0, 1], 0, 0, 0, [0, { [_hQ]: _vi }], 0, () => exports.MetricExpression$, 0, 0, 0, () => exports.MetricAiContext$, 64 | 0, () => exports.FragmentSpec$], 5
];
exports.UpdateMetricOutput$ = [3, n7, _UMO,
    0,
    [_met, _mod, _w],
    [() => exports.MetricDefinition$, () => exports.Metric$, () => ValidationWarningList]
];
exports.ValidateMetricInput$ = [3, n7, _VMI,
    0,
    [_nI, _na, _des, _dSI, _sT, _la, _expre, _dTG, _uni, _rT, _aCi, _oCn, _fr],
    [[0, 1], 0, 0, 0, 0, 0, () => exports.MetricExpression$, 0, 0, 0, () => exports.MetricAiContext$, 64 | 0, () => exports.FragmentSpec$], 5
];
exports.ValidateMetricOutput$ = [3, n7, _VMO,
    0,
    [_w],
    [() => ValidationWarningList], 1
];
exports.ValidationWarning$ = [3, n7, _VW,
    0,
    [_fie, _m, _sev],
    [0, 0, 0], 3
];
exports.CreateNamespaceInput$ = [3, n4, _CNI,
    0,
    [_na, _ow, _dN, _des, _lan, _cT],
    [0, [() => OwnerEmail, 0], 0, 0, 0, [0, 4]], 2
];
exports.CreateNamespaceOutput$ = [3, n4, _CNO,
    0,
    [_name],
    [[() => exports.NamespaceDetail$, 0]], 1
];
exports.DeleteNamespaceInput$ = [3, n4, _DNI,
    0,
    [_nI],
    [[0, 1]], 1
];
exports.DeleteNamespaceOutput$ = [3, n4, _DNO,
    0,
    [_nI, _st],
    [0, 0], 2
];
exports.GetNamespaceInput$ = [3, n4, _GNI,
    0,
    [_nI],
    [[0, 1]], 1
];
exports.GetNamespaceOutput$ = [3, n4, _GNO,
    0,
    [_name],
    [[() => exports.NamespaceDetail$, 0]], 1
];
exports.ListNamespacesInput$ = [3, n4, _LNI,
    0,
    [_nT, _mR],
    [[0, { [_hQ]: _nT }], [1, { [_hQ]: _mR }]]
];
exports.ListNamespacesOutput$ = [3, n4, _LNO,
    0,
    [_names, _nT],
    [() => NamespaceSummaryList, 0], 1
];
exports.NamespaceDetail$ = [3, n4, _ND,
    0,
    [_nI, _na, _ow, _st, _lan, _cA, _dN, _des, _dZPI, _sCo, _uA, _aWN, _dEI, _vH, _vHR],
    [0, 0, [() => OwnerEmail, 0], 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0], 6
];
exports.NamespaceSummary$ = [3, n4, _NS,
    0,
    [_nI, _na, _st, _lan, _dN, _sCo, _cA, _uA],
    [0, 0, 0, 0, 0, 1, 0, 0], 4
];
exports.UpdateNamespaceInput$ = [3, n4, _UNI,
    0,
    [_nI, _dN, _des],
    [[0, 1], 0, 0], 1
];
exports.UpdateNamespaceOutput$ = [3, n4, _UNO,
    0,
    [_name],
    [[() => exports.NamespaceDetail$, 0]], 1
];
exports.UpdateNamespaceStatusInput$ = [3, n4, _UNSI,
    0,
    [_nI, _st],
    [[0, 1], 0], 2
];
exports.UpdateNamespaceStatusOutput$ = [3, n4, _UNSO,
    0,
    [_name],
    [[() => exports.NamespaceDetail$, 0]], 1
];
exports.BreakingMetric$ = [3, n2, _BM,
    0,
    [_mI, _na, _mCI],
    [0, 0, 0], 3
];
exports.BreakingMetricsConflictDetail$ = [3, n2, _BMCD,
    0,
    [_m, _bM, _bMH],
    [0, () => BreakingMetricList, 2], 2
];
exports.CatalogGaps$ = [3, n2, _CG,
    0,
    [_mTi, _mCi, _e, _eC],
    [64 | 0, () => MissingMappedColumnList, 0, 0], 2
];
exports.DeleteOntologyInput$ = [3, n2, _DOI,
    0,
    [_nI, _oIn],
    [[0, 1], [0, { [_hQ]: _oi }]], 2
];
exports.DeployOntologyVersionInput$ = [3, n2, _DOVI,
    0,
    [_nI, _ve, _aBM],
    [[0, 1], [1, 1], 64 | 0], 2
];
exports.DeployOntologyVersionOutput$ = [3, n2, _DOVO,
    0,
    [_dIe],
    [0], 1
];
exports.DownloadOntologyInput$ = [3, n2, _DOIo,
    0,
    [_nI, _oIn],
    [[0, 1], [0, 1]], 2
];
exports.DownloadOntologyOutput$ = [3, n2, _DOO,
    0,
    [_dU, _eIS],
    [[() => PresignedUrl, 0], 1], 1
];
exports.FetchOntologyInput$ = [3, n2, _FOI,
    0,
    [_nI, _oIn, _sU],
    [[0, 1], [0, 1], 0], 2
];
exports.FetchOntologyOutput$ = [3, n2, _FOO,
    0,
    [_res],
    [15], 1
];
exports.GetGraphClassInput$ = [3, n2, _GGCI,
    0,
    [_nI, _ur],
    [[0, 1], [0, { [_hQ]: _ur }]], 2
];
exports.GetGraphDatatypePropertyInput$ = [3, n2, _GGDPI,
    0,
    [_nI, _ur],
    [[0, 1], [0, { [_hQ]: _ur }]], 2
];
exports.GetGraphObjectPropertyInput$ = [3, n2, _GGOPI,
    0,
    [_nI, _ur],
    [[0, 1], [0, { [_hQ]: _ur }]], 2
];
exports.GetIngestStatusInput$ = [3, n2, _GISI,
    0,
    [_nI, _oIn, _jI],
    [[0, 1], [0, 1], [0, 1]], 3
];
exports.GetIngestStatusOutput$ = [3, n2, _GISO,
    0,
    [_res],
    [() => exports.IngestJob$], 1
];
exports.GetOntologyDeploymentInput$ = [3, n2, _GODI,
    0,
    [_nI, _dIe],
    [[0, 1], [0, 1]], 2
];
exports.GetOntologyInput$ = [3, n2, _GOI,
    0,
    [_nI, _oIn],
    [[0, 1], [0, 1]], 2
];
exports.GetOntologyOutput$ = [3, n2, _GOO,
    0,
    [_ont],
    [15], 1
];
exports.GetOntologyOverviewInput$ = [3, n2, _GOOI,
    0,
    [_nI, _oIn, _li, _of, _sa],
    [[0, 1], [0, { [_hQ]: _oi }], [1, { [_hQ]: _li }], [1, { [_hQ]: _of }], [2, { [_hQ]: _sa }]], 2
];
exports.GetOntologyUploadUrlInput$ = [3, n2, _GOUUIe,
    0,
    [_nI, _file, _cTo, _oIn, _ti],
    [[0, 1], 0, 0, 0, 0], 2
];
exports.GetOntologyUploadUrlOutput$ = [3, n2, _GOUUOe,
    0,
    [_uU, _sK, _oIn],
    [[() => PresignedUrl, 0], 0, 0], 3
];
exports.GetOntologyVersionInput$ = [3, n2, _GOVI,
    0,
    [_nI, _ve, _cC],
    [[0, 1], [1, 1], [2, { [_hQ]: _cC }]], 2
];
exports.GetOntologyVersionOutput$ = [3, n2, _GOVO,
    0,
    [_ve, _man, _di, _dUo, _bM, _bMH, _cG],
    [() => exports.OntologyVersionSummary$, 15, 15, 128 | 0, () => BreakingMetricList, 2, () => exports.CatalogGaps$], 5
];
exports.GraphEdge$ = [3, n2, _GE,
    0,
    [_pred, _dir, _ne, _pL],
    [0, 0, () => exports.GraphNeighbor$, 0], 3
];
exports.GraphNeighbor$ = [3, n2, _GN,
    0,
    [_ur, _k, _la],
    [0, 0, 0], 2
];
exports.GraphSearchHit$ = [3, n2, _GSH,
    0,
    [_ur, _k, _la, _gU],
    [0, 0, 0, 64 | 0], 2
];
exports.GraphSearchInput$ = [3, n2, _GSIr,
    0,
    [_nI, _q_, _k, _oIn, _eOI, _li, _of],
    [[0, 1], [0, { [_hQ]: _q_ }], [0, { [_hQ]: _k }], [0, { [_hQ]: _oi }], [0, { [_hQ]: _eoi }], [1, { [_hQ]: _li }], [1, { [_hQ]: _of }]], 2
];
exports.GraphSearchOutput$ = [3, n2, _GSOr,
    0,
    [_hi, _tCo],
    [() => GraphSearchHitList, 1], 1
];
exports.GraphVertex$ = [3, n2, _GV,
    0,
    [_ur, _k, _name, _typ, _lab, _comm, _aL, _gU, _iM, _sup, _edg],
    [0, 0, 0, 64 | 0, 64 | 0, 64 | 0, 64 | 0, 64 | 0, 2, [2, n2, _SAu, 0, 0, 64 | 0], () => GraphEdgeList], 3
];
exports.IngestJob$ = [3, n2, _IJ,
    0,
    [_jI, _oIn, _st, _e, _res],
    [0, 0, 0, 0, () => exports.IngestJobResult$], 3
];
exports.IngestJobResult$ = [3, n2, _IJR,
    0,
    [_oIn, _cCl, _eCm],
    [0, 1, 1]
];
exports.IngestOntologyFromS3Input$ = [3, n2, _IOFSI,
    0,
    [_nI, _oIn, _sK, _for, _ti, _oT, _cT],
    [[0, 1], [0, 1], 0, 0, 0, 0, [0, 4]], 3
];
exports.IngestOntologyFromS3Output$ = [3, n2, _IOFSO,
    0,
    [_res],
    [() => exports.IngestJob$], 1
];
exports.ListOntologiesInput$ = [3, n2, _LOI,
    0,
    [_nI, _oT, _dT, _ur, _sR, _lT, _li, _nT, _mR],
    [[0, 1], [0, { [_hQ]: _ot_ }], [0, { [_hQ]: _dt }], [0, { [_hQ]: _ur }], [0, { [_hQ]: _sr }], [0, { [_hQ]: _lt }], [1, { [_hQ]: _li }], [0, { [_hQ]: _nT }], [1, { [_hQ]: _mR }]], 1
];
exports.ListOntologiesOutput$ = [3, n2, _LOO,
    0,
    [_onto, _nT],
    [() => OntologyRecordList, 0], 1
];
exports.ListOntologyVersionsInput$ = [3, n2, _LOVI,
    0,
    [_nI, _nT, _mR],
    [[0, 1], [0, { [_hQ]: _nT }], [1, { [_hQ]: _mR }]], 1
];
exports.ListOntologyVersionsOutput$ = [3, n2, _LOVO,
    0,
    [_ver, _nT, _aVc, _lDa, _sD, _rAV, _sUO],
    [() => OntologyVersionSummaryList, 0, 1, () => exports.OntologyDeployment$, () => exports.OntologyDeployment$, 1, 2], 1
];
exports.MissingMappedColumn$ = [3, n2, _MMC,
    0,
    [_tabl, _colu, _iri],
    [0, 0, 64 | 0], 3
];
exports.OntologyClassSummary$ = [3, n2, _OCS,
    0,
    [_ur, _la, _com, _gT, _mTa, _sCO],
    [0, 0, 0, 0, 0, 64 | 0], 1
];
exports.OntologyDeployment$ = [3, n2, _OD,
    0,
    [_dIe, _ve, _st, _part, _prog, _rB, _e, _cA, _uA],
    [0, 1, 0, 2, 128 | 0, 0, 0, 0, 0], 5
];
exports.OntologyDiffCounts$ = [3, n2, _ODC,
    0,
    [_ad, _rem, _cha],
    [1, 1, 1]
];
exports.OntologyDiffSummary$ = [3, n2, _ODS,
    0,
    [_cl, _oP, _dP],
    [() => exports.OntologyDiffCounts$, () => exports.OntologyDiffCounts$, () => exports.OntologyDiffCounts$]
];
exports.OntologyOverview$ = [3, n2, _OO,
    0,
    [_oIn, _name, _gUr, _cl, _oP, _dP, _tC, _tOP, _tDP],
    [0, 0, 0, () => OntologyClassSummaryList, () => OntologyPropertySummaryList, () => OntologyPropertySummaryList, 1, 1, 1], 2
];
exports.OntologyPropertySummary$ = [3, n2, _OPS,
    0,
    [_ur, _la, _do, _ran],
    [0, 0, 0, 0], 1
];
exports.OntologyRecord$ = [3, n2, _OR,
    0,
    [_oIn, _ur, _ti, _des, _oT, _pS, _st, _dE, _for, _dTo, _cCl, _pC, _aCx, _eCm, _gUr, _cA, _uA],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 64 | 0, 1, 1, 1, 1, 0, 0, 0], 2
];
exports.OntologyVersionSummary$ = [3, n2, _OVS,
    0,
    [_ve, _st, _oIn, _so, _pVa, _sPI, _cB, _cA, _dS, _e],
    [1, 0, 0, 0, 1, 0, 0, 0, () => exports.OntologyDiffSummary$, 0], 4
];
exports.UploadOntologyInput$ = [3, n2, _UOI,
    0,
    [_nI, _oIn, _b],
    [[0, 1], [0, 1], [21, 16]], 3
];
exports.UploadOntologyOutput$ = [3, n2, _UOO,
    0,
    [_res],
    [15], 1
];
exports.AcceptProposalInput$ = [3, n8, _API,
    0,
    [_nI, _pIr, _oIn, _dep, _eR],
    [[0, 1], [0, 1], 0, 2, 1], 2
];
exports.AcceptProposalOutput$ = [3, n8, _APO,
    0,
    [_pIr, _st],
    [0, 0], 2
];
exports.BridgeOptions$ = [3, n8, _BO,
    0,
    [_mTax, _conc, _dR],
    [1, 1, 2]
];
exports.BridgeReport$ = [3, n8, _BR,
    0,
    [_oIn, _dR, _pIr, _tCa, _tWE, _tWEa, _tD, _cDo, _rBe, _rBR, _rBM, _rBMS, _aTE, _tL, _cL, _dTe, _dCe, _lin, _lCl, _lF, _fLE, _fT, _no, _eS],
    [0, 2, 0, 1, 1, 64 | 0, 1, 1, 1, 1, 1, 64 | 0, 1, 1, 1, 64 | 0, 64 | 0, 64 | 0, 1, 1, 0, 64 | 0, 64 | 0, 1]
];
exports.CancelProposalInput$ = [3, n8, _CPI,
    0,
    [_nI, _pIr],
    [[0, 1], [0, 1]], 2
];
exports.CancelProposalOutput$ = [3, n8, _CPO,
    0,
    [_pIr, _st],
    [0, 0], 2
];
exports.CompileConstraintsInput$ = [3, n8, _CCI,
    0,
    [_nI, _pIr, _cc, _ct, _crt],
    [[0, 1], [0, 1], 15, 0, 0], 3
];
exports.CompileConstraintsOutput$ = [3, n8, _CCO,
    0,
    [_pIr, _st_, _rt],
    [0, 0, 0], 2
];
exports.ConceptMatch$ = [3, n8, _CM,
    0,
    [_sT, _sCou, _mTa, _sTI, _mCU, _mOI, _si],
    [0, 0, 0, 0, 0, 0, 1], 3
];
exports.CreateRuleInput$ = [3, n8, _CRI,
    0,
    [_nI, _na, _k, _cUl, _prop, _des, _spe, _tur, _st, _cT],
    [[0, 1], 0, 0, 0, 0, 0, 15, 0, 0, [0, 4]], 3
];
exports.CreateRuleOutput$ = [3, n8, _CRO,
    0,
    [_r, _w],
    [() => exports.Rule$, 64 | 0], 1
];
exports.DatatypeRepairChange$ = [3, n8, _DRC,
    0,
    [_fou, _can],
    [0, 0], 2
];
exports.DeleteRuleInput$ = [3, n8, _DRI,
    0,
    [_nI, _rI],
    [[0, 1], [0, 1]], 2
];
exports.DeleteRuleOutput$ = [3, n8, _DRO,
    0,
    [],
    []
];
exports.DraftRuleInput$ = [3, n8, _DRIr,
    0,
    [_nI, _des, _cUl, _prop],
    [[0, 1], 0, 0, 0], 2
];
exports.DraftRuleOutput$ = [3, n8, _DROr,
    0,
    [_tur, _spe, _enf, _mIo, _w],
    [0, 15, 2, 0, 64 | 0]
];
exports.DroppedTable$ = [3, n8, _DT,
    0,
    [_tN, _rea],
    [0, 0], 2
];
exports.DryRunRuleResult$ = [3, n8, _DRRR,
    0,
    [_rI, _st, _vC, _sS, _exa, _rea],
    [0, 0, 1, 1, () => DryRunViolationExampleList, 0], 2
];
exports.DryRunRulesInput$ = [3, n8, _DRRI,
    0,
    [_nI, _rI, _sLa, _cT],
    [[0, 1], 0, 1, [0, 4]], 1
];
exports.DryRunRulesOutput$ = [3, n8, _DRRO,
    0,
    [_jI, _st],
    [0, 0], 2
];
exports.DryRunViolationExample$ = [3, n8, _DRVE,
    0,
    [_fN, _sUh, _m],
    [0, 0, 0], 1
];
exports.FoundationalOntologySummary$ = [3, n8, _FOS,
    0,
    [_ke, _ti, _des, _ur, _dTo],
    [0, 0, 0, 0, 64 | 0], 2
];
exports.GetDryRunRulesJobInput$ = [3, n8, _GDRRJI,
    0,
    [_nI, _jI],
    [[0, 1], [0, 1]], 2
];
exports.GetDryRunRulesJobOutput$ = [3, n8, _GDRRJO,
    0,
    [_jI, _st, _e, _resu, _w],
    [0, 0, 0, () => DryRunRuleResultList, 64 | 0], 2
];
exports.GetInductionJobInput$ = [3, n8, _GIJIe,
    0,
    [_nI, _jI, _inc],
    [[0, 1], [0, 1], [0, { [_hQ]: _inc }]], 2
];
exports.GetInductionJobOutput$ = [3, n8, _GIJO,
    0,
    [_jI, _st, _cA, _repo, _sTo, _prog, _bR, _e],
    [0, 0, 4, () => exports.InductionReport$, 0, 0, () => exports.BridgeReport$, 0], 3
];
exports.GetInferConstraintsJobInput$ = [3, n8, _GICJI,
    0,
    [_nI, _pIr, _jI],
    [[0, 1], [0, 1], [0, 1]], 3
];
exports.GetInferConstraintsJobOutput$ = [3, n8, _GICJO,
    0,
    [_jI, _pIr, _st, _e, _ic],
    [0, 0, 0, 0, 15], 3
];
exports.GetInferRulesJobInput$ = [3, n8, _GIRJI,
    0,
    [_nI, _jI],
    [[0, 1], [0, 1]], 2
];
exports.GetInferRulesJobOutput$ = [3, n8, _GIRJO,
    0,
    [_jI, _st, _e, _er, _iC, _proc, _tot, _w],
    [0, 0, 0, 64 | 0, 1, 1, 1, 64 | 0], 2
];
exports.GetProposalInput$ = [3, n8, _GPI,
    0,
    [_nI, _pIr],
    [[0, 1], [0, 1]], 2
];
exports.GetProposalOutput$ = [3, n8, _GPO,
    0,
    [_pIr, _st, _oIn, _oTn, _rTr, _oU, _rU, _mUa, _cUo, _meta, _aEc, _pVu, _aDH, _aDI, _aDS, _aP, _stu],
    [0, 0, 0, 0, 0, [() => PresignedUrl, 0], [() => PresignedUrl, 0], [() => PresignedUrl, 0], [() => PresignedUrl, 0], () => exports.ProposalMetadata$, 0, 1, 15, 0, 0, 15, 15], 3
];
exports.GetProposalUploadUrlsInput$ = [3, n8, _GPUUI,
    0,
    [_nI, _pIr],
    [[0, 1], [0, 1]], 2
];
exports.GetProposalUploadUrlsOutput$ = [3, n8, _GPUUO,
    0,
    [_rIe, _oPU, _rPU],
    [0, [() => PresignedUrl, 0], [() => PresignedUrl, 0]], 3
];
exports.GetProposalValidationJobInput$ = [3, n8, _GPVJI,
    0,
    [_nI, _pIr, _jI],
    [[0, 1], [0, 1], [0, 1]], 3
];
exports.GetProposalValidationJobOutput$ = [3, n8, _GPVJO,
    0,
    [_jI, _pIr, _st, _cA, _e, _repo],
    [0, 0, 0, 0, 0, () => exports.ProposalValidationReport$], 4
];
exports.GetRuleImportJobInput$ = [3, n8, _GRIJI,
    0,
    [_nI, _jI],
    [[0, 1], [0, 1]], 2
];
exports.GetRuleImportJobOutput$ = [3, n8, _GRIJO,
    0,
    [_jI, _st, _e, _er, _iCm, _proc, _tot, _sUk, _cha, _w],
    [0, 0, 0, 64 | 0, 1, 1, 1, 1, 1, 64 | 0], 2
];
exports.GetRuleInput$ = [3, n8, _GRI,
    0,
    [_nI, _rI],
    [[0, 1], [0, 1]], 2
];
exports.GetRuleOutput$ = [3, n8, _GRO,
    0,
    [_r],
    [() => exports.Rule$], 1
];
exports.GetRuleTurtleInput$ = [3, n8, _GRTI,
    0,
    [_nI, _rI],
    [[0, 1], [0, 1]], 2
];
exports.GetRuleTurtleOutput$ = [3, n8, _GRTO,
    0,
    [_tur],
    [0], 1
];
exports.GetRuleUploadUrlInput$ = [3, n8, _GRUUI,
    0,
    [_nI, _file],
    [[0, 1], 0], 2
];
exports.GetRuleUploadUrlOutput$ = [3, n8, _GRUUO,
    0,
    [_uU, _sK],
    [[() => PresignedUrl, 0], 0], 2
];
exports.ImportRulesInput$ = [3, n8, _IRIm,
    0,
    [_nI, _sK, _cT],
    [[0, 1], 0, [0, 4]], 2
];
exports.ImportRulesOutput$ = [3, n8, _IRO,
    0,
    [_jI, _st, _iCm, _w],
    [0, 0, 1, 64 | 0], 2
];
exports.InducedDatasource$ = [3, n8, _ID,
    0,
    [_dIa, _pIr, _oIn, _la, _tP, _cP, _nCC],
    [0, 0, 0, 0, 1, 1, 1], 1
];
exports.InductionJobSummary$ = [3, n8, _IJS,
    0,
    [_jI, _st, _cA, _sTo, _tP, _nCC, _e],
    [0, 0, 4, 0, 1, 1, 0], 3
];
exports.InductionReport$ = [3, n8, _IR,
    0,
    [_tP, _cP, _nCC, _mat, _gOU, _iOI, _dTr],
    [1, 1, 1, () => ConceptMatchList, 64 | 0, 0, () => DroppedTableList], 4
];
exports.InferConstraintsInput$ = [3, n8, _ICIn,
    0,
    [_nI, _pIr, _cT],
    [[0, 1], [0, 1], [0, 4]], 2
];
exports.InferConstraintsOutput$ = [3, n8, _ICO,
    0,
    [_jI, _pIr, _st],
    [0, 0, 0], 3
];
exports.InferRulesInput$ = [3, n8, _IRIn,
    0,
    [_nI, _cT],
    [[0, 1], [0, 4]], 1
];
exports.InferRulesOutput$ = [3, n8, _IROn,
    0,
    [_jI, _st],
    [0, 0], 2
];
exports.ListFoundationalOntologiesInput$ = [3, n8, _LFOI,
    0,
    [_nI],
    [[0, 1]], 1
];
exports.ListFoundationalOntologiesOutput$ = [3, n8, _LFOO,
    0,
    [_it],
    [() => FoundationalOntologyList], 1
];
exports.ListInducedDatasourcesInput$ = [3, n8, _LIDI,
    0,
    [_nI, _nT, _mR],
    [[0, 1], [0, { [_hQ]: _nT }], [1, { [_hQ]: _mR }]], 1
];
exports.ListInducedDatasourcesOutput$ = [3, n8, _LIDO,
    0,
    [_dataso, _nT],
    [() => InducedDatasourceList, 0], 1
];
exports.ListInductionJobsInput$ = [3, n8, _LIJI,
    0,
    [_nI, _st, _nT, _mR],
    [[0, 1], [0, { [_hQ]: _st }], [0, { [_hQ]: _nT }], [1, { [_hQ]: _mR }]], 1
];
exports.ListInductionJobsOutput$ = [3, n8, _LIJO,
    0,
    [_jo, _nT],
    [() => InductionJobSummaryList, 0], 1
];
exports.ListProposalsInput$ = [3, n8, _LPI,
    0,
    [_nI, _st, _oIn, _sTo, _pTr, _nT, _mR],
    [[0, 1], [0, { [_hQ]: _st }], [0, { [_hQ]: _oIn }], [0, { [_hQ]: _st__ }], [0, { [_hQ]: _ty }], [0, { [_hQ]: _nT }], [1, { [_hQ]: _mR }]], 1
];
exports.ListProposalsOutput$ = [3, n8, _LPO,
    0,
    [_propo, _nT],
    [() => ProposalSummaryList, 0], 1
];
exports.ListRulesInput$ = [3, n8, _LRI,
    0,
    [_nI, _k, _st, _mR, _nT],
    [[0, 1], [0, { [_hQ]: _k }], [0, { [_hQ]: _st }], [1, { [_hQ]: _mR }], [0, { [_hQ]: _nT }]], 1
];
exports.ListRulesOutput$ = [3, n8, _LRO,
    0,
    [_ru, _nT, _pOR, _oR],
    [() => RuleList, 0, 2, 2], 1
];
exports.LoadFoundationalOntologyInput$ = [3, n8, _LFOIo,
    0,
    [_nI, _ke, _cT],
    [[0, 1], [0, 1], [0, 4]], 2
];
exports.LoadFoundationalOntologyOutput$ = [3, n8, _LFOOo,
    0,
    [_st, _oIn, _cCl, _eCm],
    [0, 0, 1, 1], 1
];
exports.ProposalMetadata$ = [3, n8, _PMr,
    0,
    [_dIat, _la, _tP, _cP, _nCC],
    [64 | 0, 0, 1, 1, 1]
];
exports.ProposalSummary$ = [3, n8, _PS,
    0,
    [_pIr, _st, _oIn, _sTo, _meta],
    [0, 0, 0, 0, () => exports.ProposalMetadata$], 3
];
exports.ProposalValidationFinding$ = [3, n8, _PVF,
    0,
    [_vali, _tie, _sev, _co, _m, _sub, _det],
    [0, 0, 0, 0, 0, 0, 15], 5
];
exports.ProposalValidationReport$ = [3, n8, _PVR,
    0,
    [_jI, _pIr, _pas, _fi, _tRi, _cA],
    [0, 0, 2, () => ProposalValidationFindingList, 64 | 0, 0], 6
];
exports.PublishRulesInput$ = [3, n8, _PRI,
    0,
    [_nI, _cE, _cT],
    [[0, 1], 2, [0, 4]], 1
];
exports.PublishRulesOutput$ = [3, n8, _PRO,
    0,
    [_cPo, _rP, _w],
    [1, 1, 64 | 0], 2
];
exports.RejectProposalsInput$ = [3, n8, _RPI,
    0,
    [_nI, _pIro, _rea],
    [[0, 1], 64 | 0, 0], 3
];
exports.RejectProposalsOutput$ = [3, n8, _RPO,
    0,
    [_rej],
    [1], 1
];
exports.RepairProposalDatatypesInput$ = [3, n8, _RPDI,
    0,
    [_nI, _pIr, _dR, _eR],
    [[0, 1], [0, 1], 2, 1], 2
];
exports.RepairProposalDatatypesOutput$ = [3, n8, _RPDO,
    0,
    [_pIr, _rCep, _chan, _dR, _rev],
    [0, 1, () => DatatypeRepairChangeList, 2, 1], 3
];
exports.Rule$ = [3, n8, _R,
    0,
    [_rI, _na, _k, _so, _st, _cUl, _prop, _des, _spe, _tur, _cA, _uA],
    [0, 0, 0, 0, 0, 0, 0, 0, 15, 0, 0, 0], 5
];
exports.StartInductionInput$ = [3, n8, _SII,
    0,
    [_nI, _dIat, _oUP, _la, _cTon, _rMT, _stra, _bO, _gOI, _gM, _gAr, _cT],
    [[0, 1], 64 | 0, 0, 0, 1, 1, 0, () => exports.BridgeOptions$, 64 | 0, 0, 0, [0, 4]], 3
];
exports.StartInductionOutput$ = [3, n8, _SIO,
    0,
    [_jI],
    [0], 1
];
exports.UpdateProposalInput$ = [3, n8, _UPI,
    0,
    [_nI, _pIr, _oTn, _rTr, _gO, _nTo, _oUn, _rUr, _uRI, _cc, _crt, _ct],
    [[0, 1], 0, 0, 0, 128 | 0, 64 | 0, 2, 2, 0, 15, 0, 0], 2
];
exports.UpdateProposalOutput$ = [3, n8, _UPO,
    0,
    [_pIr, _st],
    [0, 0], 2
];
exports.UpdateRuleInput$ = [3, n8, _URI,
    0,
    [_nI, _rI, _na, _st, _cUl, _prop, _des, _spe, _tur, _eUA],
    [[0, 1], [0, 1], 0, 0, 0, 0, 0, 15, 0, 0], 2
];
exports.UpdateRuleOutput$ = [3, n8, _URO,
    0,
    [_r, _w],
    [() => exports.Rule$, 64 | 0], 1
];
exports.ValidateProposalInput$ = [3, n8, _VPI,
    0,
    [_nI, _pIr, _tier, _sST, _cQ, _cT],
    [[0, 1], [0, 1], 64 | 0, 0, 64 | 0, [0, 4]], 2
];
exports.ValidateProposalOutput$ = [3, n8, _VPO,
    0,
    [_jI, _pIr, _st, _cA],
    [0, 0, 0, 0], 4
];
exports.GetNamespaceRoleInput$ = [3, n9, _GNRI,
    0,
    [_nI, _rIo],
    [[0, 1], [0, 1]], 2
];
exports.GetNamespaceRoleOutput$ = [3, n9, _GNRO,
    0,
    [_ro],
    [() => exports.RoleDetail$], 1
];
exports.ListNamespaceRolesInput$ = [3, n9, _LNRI,
    0,
    [_nI],
    [[0, 1]], 1
];
exports.ListNamespaceRolesOutput$ = [3, n9, _LNRO,
    0,
    [_rol],
    [() => RoleSummaryList], 1
];
exports.ListPlatformRolesInput$ = [3, n9, _LPRI,
    0,
    [],
    []
];
exports.ListPlatformRolesOutput$ = [3, n9, _LPRO,
    0,
    [_rol],
    [() => RoleSummaryList], 1
];
exports.RoleDetail$ = [3, n9, _RD,
    0,
    [_rIo, _na, _sc, _iBI, _des, _cPe],
    [0, 0, 0, 2, 0, 0], 4
];
exports.RoleSummary$ = [3, n9, _RS,
    0,
    [_rIo, _na, _sc, _iBI, _des],
    [0, 0, 0, 2, 0], 4
];
exports.ApproveSourceInput$ = [3, n5, _ASI,
    0,
    [_nI, _sIo],
    [[0, 1], [0, 1]], 2
];
exports.ApproveSourceOutput$ = [3, n5, _ASO,
    0,
    [_sIo, _st],
    [0, 0], 2
];
exports.BusinessMetadataOutput$ = [3, n5, _BMO,
    0,
    [_des, _sy, _gTl, _tag, _eSn, _rS, _conf],
    [0, 64 | 0, 64 | 0, 64 | 0, 0, 0, 1]
];
exports.ColumnMetadata$ = [3, n5, _CMo,
    0,
    [_na, _dTa, _nul, _iPK, _des, _bMu, _dVi, _pD],
    [0, 0, 2, 2, 0, () => exports.BusinessMetadataOutput$, [() => DistinctValueList, 0], 2], 2
];
exports.CreateDatabaseSourceInput$ = [3, n5, _CDSI,
    0,
    [_na, _gC, _jC, _cCC, _dSWC, _sCp, _mEE],
    [0, [() => exports.GlueConfiguration$, 0], [() => exports.JdbcConfiguration$, 0], () => exports.CustomConnectorConfiguration$, () => exports.DatabricksSqlWarehouseConfiguration$, () => exports.SparqlConfiguration$, 2], 1
];
exports.CreateDocumentSourceInput$ = [3, n5, _CDSIr,
    0,
    [_na, _sP, _uI, _sBA, _rA, _eCx],
    [0, 64 | 0, 0, 0, 0, () => exports.ExtractionConfig$], 1
];
exports.CreateSourceInput$ = [3, n5, _CSI,
    0,
    [_sTo, _dSa, _dSo, _cT],
    [0, [() => exports.CreateDatabaseSourceInput$, 0], () => exports.CreateDocumentSourceInput$, [0, 4]], 1
];
exports.CreateSourceOperationInput$ = [3, n5, _CSOI,
    0,
    [_nI, _b],
    [[0, 1], [() => exports.CreateSourceInput$, 16]], 2
];
exports.CreateSourceOperationOutput$ = [3, n5, _CSOO,
    0,
    [_b],
    [[() => exports.CreateSourceOutput$, 16]], 1
];
exports.CreateSourceOutput$ = [3, n5, _CSO,
    0,
    [_sIo, _st, _cA, _sJI],
    [0, 0, 4, 0], 3
];
exports.CustomConnectorConfiguration$ = [3, n5, _CCC,
    0,
    [_cFA, _dNa, _tF, _tEF],
    [0, 0, 0, 0], 2
];
exports.DatabaseSourceDetail$ = [3, n5, _DSD,
    0,
    [_gC, _jC, _cCC, _dSWC, _sCp, _mEE, _qE, _tDa, _tAa, _lSJI, _lSA, _gCN, _aDCN, _rSe, _eRv],
    [[() => exports.GlueConfiguration$, 0], [() => exports.JdbcConfiguration$, 0], () => exports.CustomConnectorConfiguration$, () => exports.DatabricksSqlWarehouseConfiguration$, () => exports.SparqlConfiguration$, 2, 0, 1, 1, 0, 4, 0, 0, () => exports.RescanSchedule$, () => exports.EventRescanConfig$]
];
exports.DatabricksSqlWarehouseConfiguration$ = [3, n5, _DSWC,
    0,
    [_wH, _hP, _dCa, _dNa, _cSA, _cARA, _tF, _tEF],
    [0, 0, 0, 0, 0, 0, 0, 0], 6
];
exports.DeleteSourceInput$ = [3, n5, _DSIe,
    0,
    [_nI, _sIo],
    [[0, 1], [0, 1]], 2
];
exports.DeleteSourceOutput$ = [3, n5, _DSO,
    0,
    [_sIo, _st],
    [0, 0]
];
exports.DocumentSourceDetail$ = [3, n5, _DSDo,
    0,
    [_sP, _sBA, _rA, _eCx, _cRI, _iG, _fTi, _fS, _fE, _eMr, _pIre, _dPo, _cLLM, _cEh, _cGh],
    [64 | 0, 0, 0, () => exports.ExtractionConfig$, 0, 1, 1, 1, 1, 0, () => PreprocessingIssueList, 1, 1, 1, 1]
];
exports.EventRescanConfig$ = [3, n5, _ERC,
    0,
    [_ena],
    [2], 1
];
exports.ExtractionConfig$ = [3, n5, _ECx,
    0,
    [_eMx, _pTE, _uBI, _eV, _ePE, _pEC, _iEC, _pTre, _eTE, _cShu, _cO, _dPV, _bMA, _oG],
    [0, 0, 2, 2, 2, 64 | 0, 2, 64 | 0, 2, 1, 1, 2, 0, () => exports.OntologyGuide$]
];
exports.ForeignKeyInput$ = [3, n5, _FKI,
    0,
    [_colu, _tT, _tCar, _so, _rS, _tDI, _prov],
    [0, 0, 0, 0, 0, 0, 0], 2
];
exports.ForeignKeyOutput$ = [3, n5, _FKO,
    0,
    [_colu, _tT, _tCar, _so, _conf, _rS, _tDI, _prov],
    [0, 0, 0, 0, 1, 0, 0, 0]
];
exports.GetSourceOperationInput$ = [3, n5, _GSOI,
    0,
    [_nI, _sIo],
    [[0, 1], [0, 1]], 2
];
exports.GetSourceOperationOutput$ = [3, n5, _GSOO,
    0,
    [_b],
    [[() => exports.GetSourceOutput$, 16]], 1
];
exports.GetSourceOutput$ = [3, n5, _GSOe,
    0,
    [_sIo, _nI, _na, _sTo, _sSTo, _st, _cA, _uA, _dD, _dDo],
    [0, 0, 0, 0, 0, 0, 4, 4, [() => exports.DatabaseSourceDetail$, 0], () => exports.DocumentSourceDetail$], 7
];
exports.GetSourceScanJobInput$ = [3, n5, _GSSJI,
    0,
    [_nI, _sIo, _jI],
    [[0, 1], [0, 1], [0, 1]], 3
];
exports.GetSourceScanJobOutput$ = [3, n5, _GSSJO,
    0,
    [_jI, _sIo, _st, _sAt, _tDa, _tP, _tTa, _tAab, _tRa, _tMa, _cAo, _eMr, _tFa, _fT, _fW],
    [0, 0, 0, 4, 1, 1, 1, 1, 1, 1, 4, 0, 1, 64 | 0, 64 | 0], 4
];
exports.GetSourceTableInput$ = [3, n5, _GSTIe,
    0,
    [_nI, _sIo, _tIa],
    [[0, 1], [0, 1], [0, 1]], 3
];
exports.GetSourceTableOutput$ = [3, n5, _GSTOe,
    0,
    [_tIa, _na, _datab, _rS, _col, _bMu, _pK, _fK, _tMe, _pD, _rD, _ad, _qW],
    [0, 0, 0, 0, [() => ColumnMetadataList, 0], () => exports.BusinessMetadataOutput$, () => exports.PrimaryKeyOutput$, () => ForeignKeyList, () => exports.TechnicalMetadataOutput$, 2, () => exports.RescanTableDiff$, 2, 0], 5
];
exports.GetSourceUploadUrlsInput$ = [3, n5, _GSUUI,
    0,
    [_nI, _files],
    [[0, 1], () => UploadFileRequestList], 2
];
exports.GetSourceUploadUrlsOutput$ = [3, n5, _GSUUO,
    0,
    [_uI, _sPr, _uUp, _eIx],
    [0, 0, [() => UploadUrlList, 0], 1], 4
];
exports.GlueConfiguration$ = [3, n5, _GC,
    0,
    [_cI, _reg, _dNa, _tF, _tEF, _cARA, _eIxt, _aDCN, _eE, _rWe],
    [0, 0, 0, 0, 0, 0, [() => ExternalId, 0], 0, 0, 0], 3
];
exports.JdbcConfiguration$ = [3, n5, _JC,
    0,
    [_eng, _ho, _por, _dNa, _sF, _sEF, _tF, _tEF, _cSA, _cARA, _eIxt, _war, _ro],
    [0, 0, 1, 0, 0, 0, 0, 0, 0, 0, [() => ExternalId, 0], 0, 0], 4
];
exports.KeepRescanRemovalInput$ = [3, n5, _KRRI,
    0,
    [_nI, _sIo, _tIa, _cN],
    [[0, 1], [0, 1], [0, 1], 0], 3
];
exports.KeepRescanRemovalOutput$ = [3, n5, _KRRO,
    0,
    [_tIa, _pD, _cN],
    [0, 2, 0], 2
];
exports.ListSourceScanJobsInput$ = [3, n5, _LSSJI,
    0,
    [_nI, _sIo, _nT, _mR],
    [[0, 1], [0, 1], [0, { [_hQ]: _nT }], [1, { [_hQ]: _mR }]], 2
];
exports.ListSourceScanJobsOutput$ = [3, n5, _LSSJO,
    0,
    [_it, _nT],
    [() => ScanJobEntryList, 0], 1
];
exports.ListSourcesInput$ = [3, n5, _LSIi,
    0,
    [_nI, _sTo, _nT, _mR],
    [[0, 1], [0, { [_hQ]: _sTo }], [0, { [_hQ]: _nT }], [1, { [_hQ]: _mR }]], 1
];
exports.ListSourcesOutput$ = [3, n5, _LSOi,
    0,
    [_it, _nT],
    [() => SourceSummaryList, 0], 1
];
exports.ListSourceTablesInput$ = [3, n5, _LSTI,
    0,
    [_nI, _sIo, _nT, _mR, _rS],
    [[0, 1], [0, 1], [0, { [_hQ]: _nT }], [1, { [_hQ]: _mR }], [0, { [_hQ]: _rS }]], 2
];
exports.ListSourceTablesOutput$ = [3, n5, _LSTO,
    0,
    [_it, _nT, _sAk],
    [() => TableSummaryList, 0, 1], 1
];
exports.MetadataOverrides$ = [3, n5, _MO,
    0,
    [_des, _sy, _gTl, _tag],
    [0, 64 | 0, 64 | 0, 64 | 0]
];
exports.OntologyGuide$ = [3, n5, _OG,
    0,
    [_oSU, _aut],
    [0, 0], 1
];
exports.PreprocessingIssue$ = [3, n5, _PIr,
    0,
    [_file, _ty, _rea],
    [0, 0, 0], 3
];
exports.PrimaryKeyInput$ = [3, n5, _PKI,
    0,
    [_col],
    [64 | 0], 1
];
exports.PrimaryKeyOutput$ = [3, n5, _PKO,
    0,
    [_col, _so, _conf],
    [64 | 0, 0, 1]
];
exports.PutSourceEventRescanInput$ = [3, n5, _PSERI,
    0,
    [_nI, _sIo, _ena],
    [[0, 1], [0, 1], 2], 3
];
exports.PutSourceEventRescanOutput$ = [3, n5, _PSERO,
    0,
    [_sIo, _eRv],
    [0, () => exports.EventRescanConfig$], 2
];
exports.PutSourceRescanScheduleInput$ = [3, n5, _PSRSI,
    0,
    [_nI, _sIo, _ena, _sE, _tim],
    [[0, 1], [0, 1], 2, 0, 0], 3
];
exports.PutSourceRescanScheduleOutput$ = [3, n5, _PSRSO,
    0,
    [_sIo, _rSe],
    [0, () => exports.RescanSchedule$], 2
];
exports.RejectSourceInput$ = [3, n5, _RSI,
    0,
    [_nI, _sIo],
    [[0, 1], [0, 1]], 2
];
exports.RejectSourceOutput$ = [3, n5, _RSO,
    0,
    [_sIo, _st],
    [0, 0], 2
];
exports.RescanColumnChange$ = [3, n5, _RCC,
    0,
    [_na, _st, _fiel],
    [0, 0, () => RescanFieldChangeList], 2
];
exports.RescanFieldChange$ = [3, n5, _RFC,
    0,
    [_fie, _k, _ol, _new],
    [0, 0, 0, 0], 2
];
exports.RescanSchedule$ = [3, n5, _RSe,
    0,
    [_ena, _sE, _tim],
    [2, 0, 0], 1
];
exports.RescanSourceInput$ = [3, n5, _RSIe,
    0,
    [_nI, _sIo, _cDOR, _cT],
    [[0, 1], [0, 1], 2, [0, 4]], 2
];
exports.RescanSourceOutput$ = [3, n5, _RSOe,
    0,
    [_sIo, _st],
    [0, 0]
];
exports.RescanTableDiff$ = [3, n5, _RTD,
    0,
    [_tFab, _col],
    [() => RescanFieldChangeList, () => RescanColumnChangeList]
];
exports.ReviewSourceColumnInput$ = [3, n5, _RSCIe,
    0,
    [_nI, _sIo, _tIa, _cN, _dec],
    [[0, 1], [0, 1], [0, 1], [0, 1], 0], 5
];
exports.ReviewSourceColumnOutput$ = [3, n5, _RSCOe,
    0,
    [_tIa, _cN, _rS],
    [0, 0, 0], 3
];
exports.ReviewSourceTableInput$ = [3, n5, _RSTI,
    0,
    [_nI, _sIo, _tIa, _dec],
    [[0, 1], [0, 1], [0, 1], 0], 4
];
exports.ReviewSourceTableOutput$ = [3, n5, _RSTO,
    0,
    [_tIa, _rS],
    [0, 0], 2
];
exports.ScanJobEntry$ = [3, n5, _SJE,
    0,
    [_at, _eT, _st, _sTc, _tTr, _tDa, _tAa, _cAo, _eMr, _dec, _iR],
    [4, 0, 0, 0, 0, 1, 1, 4, 0, 0, 2], 1
];
exports.SourceSummary$ = [3, n5, _SS,
    0,
    [_sIo, _nI, _na, _sTo, _sSTo, _st, _cA, _uA, _tDa],
    [0, 0, 0, 0, 0, 0, 4, 4, 1], 7
];
exports.SparqlConfiguration$ = [3, n5, _SC,
    0,
    [_dEa, _sto, _reg, _por, _dNG, _aMu, _cSA, _pP],
    [0, 0, 0, 1, 0, 0, 0, () => SparqlPredicatePolicy], 1
];
exports.SparqlPredicateDeclaration$ = [3, n5, _SPD,
    0,
    [_fu, _iF, _iV, _data],
    [2, 2, 2, 64 | 0]
];
exports.StopSourceIngestionInput$ = [3, n5, _SSII,
    0,
    [_nI, _sIo, _eRI, _eG, _cRT],
    [[0, 1], [0, 1], 0, 1, 0], 5
];
exports.StopSourceIngestionOutput$ = [3, n5, _SSIO,
    0,
    [_sIo, _st, _rIu, _ge],
    [0, 0, 0, 1], 4
];
exports.TableSummary$ = [3, n5, _TS,
    0,
    [_tIa, _na, _datab, _rS, _cCo, _cAol, _cPD, _pR, _eSn, _pD, _ad, _qW],
    [0, 0, 0, 0, 1, 1, 1, 1, 0, 2, 2, 0], 4
];
exports.TechnicalMetadataOutput$ = [3, n5, _TMO,
    0,
    [_cCo, _pKa, _for, _loc],
    [1, 64 | 0, 0, 0]
];
exports.UpdateSourceColumnMetadataInput$ = [3, n5, _USCMI,
    0,
    [_nI, _sIo, _tIa, _cN, _ove],
    [[0, 1], [0, 1], [0, 1], [0, 1], () => exports.MetadataOverrides$], 5
];
exports.UpdateSourceColumnMetadataOutput$ = [3, n5, _USCMO,
    0,
    [_tIa, _cN, _rS],
    [0, 0, 0], 3
];
exports.UpdateSourceMetadataInput$ = [3, n5, _USMI,
    0,
    [_nI, _sIo, _na, _gC, _jC, _cCC, _sCp, _mEE],
    [[0, 1], [0, 1], 0, [() => exports.GlueConfiguration$, 0], [() => exports.JdbcConfiguration$, 0], () => exports.CustomConnectorConfiguration$, () => exports.SparqlConfiguration$, 2], 2
];
exports.UpdateSourceMetadataOutput$ = [3, n5, _USMO,
    0,
    [_sIo, _st, _uA],
    [0, 0, 4], 3
];
exports.UpdateSourceTableKeysInput$ = [3, n5, _USTKI,
    0,
    [_nI, _sIo, _tIa, _pK, _fK],
    [[0, 1], [0, 1], [0, 1], () => exports.PrimaryKeyInput$, () => ForeignKeyInputList], 3
];
exports.UpdateSourceTableKeysOutput$ = [3, n5, _USTKO,
    0,
    [_tIa, _rS],
    [0, 0], 2
];
exports.UpdateSourceTableMetadataInput$ = [3, n5, _USTMI,
    0,
    [_nI, _sIo, _tIa, _ove],
    [[0, 1], [0, 1], [0, 1], () => exports.MetadataOverrides$], 4
];
exports.UpdateSourceTableMetadataOutput$ = [3, n5, _USTMO,
    0,
    [_tIa, _rS],
    [0, 0], 2
];
exports.UploadFileRequest$ = [3, n5, _UFR,
    0,
    [_file, _cTo],
    [0, 0], 2
];
exports.UploadUrl$ = [3, n5, _UU,
    0,
    [_file, _uU],
    [0, [() => PresignedUrl, 0]], 2
];
var __Unit = "unit";
var ValidationLossList = [1, n0, _VLL,
    0, () => exports.ValidationLoss$
];
var ValidationRefusalList = [1, n0, _VRL,
    0, () => exports.ValidationRefusal$
];
var ColumnList = 64 | 0;
var GrantSummaryList = [1, n3, _GSL,
    0, [() => exports.GrantSummary$,
        0]
];
var MetricsList = 64 | 0;
var PlatformGrantSummaryList = [1, n3, _PGSL,
    0, [() => exports.PlatformGrantSummary$,
        0]
];
var TableAllowlist = 64 | 0;
var StudioAttributeList = [1, n1, _SAL,
    0, () => exports.StudioAttribute$
];
var StudioChangeSetList = [1, n1, _SCSL,
    0, () => exports.StudioChangeSet$
];
var StudioChatEventList = [1, n1, _SCEL,
    0, () => exports.StudioChatEvent$
];
var StudioFindingList = [1, n1, _SFL,
    0, () => exports.StudioFinding$
];
var StudioGraphEdgeList = [1, n1, _SGEL,
    0, () => exports.StudioGraphEdge$
];
var StudioGraphNodeList = [1, n1, _SGNL,
    0, () => exports.StudioGraphNode$
];
var StudioHistoryEntryList = [1, n1, _SHEL,
    0, () => exports.StudioHistoryEntry$
];
var StudioIriList = 64 | 0;
var StudioLabelList = [1, n1, _SLL,
    0, () => exports.StudioLabel$
];
var StudioMappingList = [1, n1, _SML,
    0, () => exports.StudioMapping$
];
var StudioMatchList = [1, n1, _SMLt,
    0, () => exports.StudioMatch$
];
var StudioMessageList = [1, n1, _SMLtu,
    0, () => exports.StudioMessage$
];
var StudioOpIdList = 64 | 0;
var StudioOpIndexList = 64 | 1;
var StudioOpList = 64 | 15;
var StudioPreviewEdgeList = [1, n1, _SPEL,
    0, () => exports.StudioPreviewEdge$
];
var StudioPreviewNodeList = [1, n1, _SPNL,
    0, () => exports.StudioPreviewNode$
];
var StudioQueryRow = [1, n1, _SQR,
    { [_spa]: 1 }, () => exports.StudioQueryCell$
];
var StudioQueryRowList = [1, n1, _SQRL,
    0, [() => StudioQueryRow,
        0]
];
var StudioQuestionList = [1, n1, _SQL,
    0, [() => exports.StudioQuestion$,
        0]
];
var StudioRebaseFailureList = [1, n1, _SRFL,
    0, () => exports.StudioRebaseFailure$
];
var StudioRenameList = [1, n1, _SRL,
    0, () => exports.StudioRename$
];
var StudioRuleAttributeList = [1, n1, _SRAL,
    0, () => exports.StudioRuleAttribute$
];
var StudioRuleFindingList = [1, n1, _SRFLt,
    0, () => exports.StudioRuleFinding$
];
var StudioRuleTermList = [1, n1, _SRTL,
    0, () => exports.StudioRuleTerm$
];
var StudioSelectedTermList = [1, n1, _SSTL,
    0, () => exports.StudioSelectedTerm$
];
var StudioStringList = 64 | 0;
var StudioStructuredTermList = [1, n1, _SSTLt,
    0, () => exports.StudioStructuredTerm$
];
var StudioSuggestedQuestionList = [1, n1, _SSQL,
    0, () => exports.StudioSuggestedQuestion$
];
var StudioTermHitList = [1, n1, _STHL,
    0, () => exports.StudioTermHit$
];
var StudioTermPropertyList = [1, n1, _STPL,
    0, () => exports.StudioTermProperty$
];
var StudioTermRefList = [1, n1, _STRL,
    0, () => exports.StudioTermRef$
];
var AggregateFilterList = [1, n7, _AFL,
    0, () => exports.AggregateFilter$
];
var DocumentList = 64 | 15;
var EvaluateCatalogDimensionList = 64 | 0;
var EvaluateCatalogEntityList = [1, n7, _ECEL,
    0, () => exports.EvaluateCatalogEntity$
];
var EvaluateCatalogFilterFieldList = [1, n7, _ECFFL,
    0, () => exports.EvaluateCatalogFilterField$
];
var EvaluateColumnList = [1, n7, _ECL,
    0, () => exports.EvaluateColumn$
];
var EvaluateFilterList = [1, n7, _EFL,
    0, () => exports.EvaluateFilter$
];
var EvaluateFilterValueList = 64 | 15;
var EvaluateGroupByList = [1, n7, _EGBL,
    0, () => exports.EvaluateGroupBy$
];
var EvaluateGroupList = [1, n7, _EGL,
    0, () => exports.EvaluateGroup$
];
var EvaluateMemberList = 64 | 15;
var EvaluateOrderByList = 64 | 0;
var EvaluateRow = 64 | 15;
var EvaluateRowList = [1, n7, _ERL,
    0, 64 | 15
];
var EvaluateSegmentGroupList = [1, n7, _ESGL,
    0, () => exports.EvaluateSegmentGroup$
];
var EvaluateSegmentList = [1, n7, _ESL,
    0, () => exports.EvaluateSegment$
];
var EvaluateWarningList = [1, n7, _EWL,
    0, () => exports.EvaluateWarning$
];
var ExampleList = 64 | 0;
var FragmentStringList = 64 | 0;
var InterchangeCarriedList = [1, n7, _ICL,
    0, () => exports.InterchangeCarriedItem$
];
var InterchangeReportList = [1, n7, _IRL,
    0, () => exports.InterchangeReportItem$
];
var JoinOnList = [1, n7, _JOL,
    0, () => exports.JoinOn$
];
var MetricAllowedValueList = 64 | 0;
var MetricDefinitionList = [1, n7, _MDL,
    0, () => exports.MetricDefinition$
];
var MetricDialectList = [1, n7, _MDLe,
    0, () => exports.MetricDialect$
];
var MetricFieldList = 64 | 0;
var MetricFilterList = [1, n7, _MFL,
    0, () => exports.MetricFilter$
];
var MetricJoinList = [1, n7, _MJL,
    0, () => exports.MetricJoin$
];
var MetricList = [1, n7, _ML,
    0, () => exports.Metric$
];
var MetricMeasureList = [1, n7, _MML,
    0, () => exports.MetricMeasure$
];
var MetricNameList = 64 | 0;
var MetricParameterList = [1, n7, _MPL,
    0, () => exports.MetricParameter$
];
var MetricReferenceList = 64 | 0;
var OntologyConceptList = 64 | 0;
var OsiWarningList = 64 | 0;
var SegmentAllowedValueList = 64 | 0;
var SegmentDescriptionList = [1, n7, _SDL,
    0, () => exports.SegmentDescription$
];
var SegmentParameterList = [1, n7, _SPL,
    0, () => exports.SegmentParameter$
];
var SegmentPhraseList = 64 | 0;
var SegmentPresetList = [1, n7, _SPLe,
    0, () => exports.SegmentPreset$
];
var SynonymList = 64 | 0;
var ValidationWarningList = [1, n7, _VWL,
    0, () => exports.ValidationWarning$
];
var NamespaceSummaryList = [1, n4, _NSL,
    0, () => exports.NamespaceSummary$
];
var BreakingMetricIdList = 64 | 0;
var BreakingMetricList = [1, n2, _BML,
    0, () => exports.BreakingMetric$
];
var GraphEdgeList = [1, n2, _GEL,
    0, () => exports.GraphEdge$
];
var GraphSearchHitList = [1, n2, _GSHL,
    0, () => exports.GraphSearchHit$
];
var MissingMappedColumnList = [1, n2, _MMCL,
    0, () => exports.MissingMappedColumn$
];
var OntologyClassSummaryList = [1, n2, _OCSL,
    0, () => exports.OntologyClassSummary$
];
var OntologyPropertySummaryList = [1, n2, _OPSL,
    0, () => exports.OntologyPropertySummary$
];
var OntologyRecordList = [1, n2, _ORL,
    0, () => exports.OntologyRecord$
];
var OntologyVersionSummaryList = [1, n2, _OVSL,
    0, () => exports.OntologyVersionSummary$
];
var StringList = 64 | 0;
var CompetencyQuestionList = 64 | 0;
var ConceptMatchList = [1, n8, _CML,
    0, () => exports.ConceptMatch$
];
var DataSourceIdList = 64 | 0;
var DatatypeRepairChangeList = [1, n8, _DRCL,
    0, () => exports.DatatypeRepairChange$
];
var DroppedTableList = [1, n8, _DTL,
    0, () => exports.DroppedTable$
];
var DryRunRuleResultList = [1, n8, _DRRRL,
    0, () => exports.DryRunRuleResult$
];
var DryRunViolationExampleList = [1, n8, _DRVEL,
    0, () => exports.DryRunViolationExample$
];
var FoundationalOntologyList = [1, n8, _FOL,
    0, () => exports.FoundationalOntologySummary$
];
var GroundingNovelTableList = 64 | 0;
var GroundingOntologyIdList = 64 | 0;
var InducedDatasourceList = [1, n8, _IDL,
    0, () => exports.InducedDatasource$
];
var InductionJobSummaryList = [1, n8, _IJSL,
    0, () => exports.InductionJobSummary$
];
var OntologyIdList = 64 | 0;
var ProposalIdList = 64 | 0;
var ProposalSummaryList = [1, n8, _PSL,
    0, () => exports.ProposalSummary$
];
var ProposalValidationFindingList = [1, n8, _PVFL,
    0, () => exports.ProposalValidationFinding$
];
var ProposalValidationTierList = 64 | 0;
var RuleList = [1, n8, _RL,
    0, () => exports.Rule$
];
var RuleWarningList = 64 | 0;
var StringList_n8 = 64 | 0;
var RoleSummaryList = [1, n9, _RSL,
    0, () => exports.RoleSummary$
];
var ColumnMetadataList = [1, n5, _CMLo,
    0, [() => exports.ColumnMetadata$,
        0]
];
var DistinctValueList = [1, n5, _DVL,
    8, 0
];
var EntityClassificationList = 64 | 0;
var FailedTableList = 64 | 0;
var FilterWarningList = 64 | 0;
var ForeignKeyInputList = [1, n5, _FKIL,
    0, () => exports.ForeignKeyInput$
];
var ForeignKeyList = [1, n5, _FKL,
    0, () => exports.ForeignKeyOutput$
];
var MetadataTermList = 64 | 0;
var PreprocessingIssueList = [1, n5, _PIL,
    0, () => exports.PreprocessingIssue$
];
var PrimaryKeyColumnList = 64 | 0;
var RescanColumnChangeList = [1, n5, _RCCL,
    0, () => exports.RescanColumnChange$
];
var RescanFieldChangeList = [1, n5, _RFCL,
    0, () => exports.RescanFieldChange$
];
var S3PrefixList = 64 | 0;
var ScanJobEntryList = [1, n5, _SJEL,
    0, () => exports.ScanJobEntry$
];
var SourceSummaryList = [1, n5, _SSL,
    0, () => exports.SourceSummary$
];
var SparqlPredicateList = 64 | 0;
var StringList_n5 = 64 | 0;
var TableSummaryList = [1, n5, _TSL,
    0, () => exports.TableSummary$
];
var TopicList = 64 | 0;
var UploadFileRequestList = [1, n5, _UFRL,
    0, () => exports.UploadFileRequest$
];
var UploadUrlList = [1, n5, _UUL,
    0, [() => exports.UploadUrl$,
        0]
];
var ColumnDenylist = [2, n3, _CD,
    0, 0, 64 | 0
];
var StudioMessageParams = 128 | 0;
var AggregateFilterValues = 128 | 0;
var DimensionJoinMap = [2, n7, _DJM,
    0, 0, () => exports.MetricJoin$
];
var DimensionMap = 128 | 0;
var EvaluateParamMap = 128 | 15;
var EvaluateRevisionMap = 128 | 1;
var PresetBindingMap = 128 | 0;
var PresetMap = [2, n7, _PM,
    0, 0, 128 | 0
];
var SegmentPresetValueMap = 128 | 0;
var SegmentValueSynonymMap = 128 | 0;
var DeploymentProgress = 128 | 0;
var SnapshotDownloadUrls = 128 | 0;
var SupersededAnnotations = [2, n2, _SAu,
    0, 0, 64 | 0
];
var GroundingOverrideMap = 128 | 0;
var SparqlPredicatePolicy = [2, n5, _SPP,
    0, 0, () => exports.SparqlPredicateDeclaration$
];
exports.MetricImportResult$ = [4, n7, _MIR,
    0,
    [_gD, _cNo, _os, _mRe, _osi, _valid],
    [() => exports.GovernedDocumentsImportReport$, () => exports.CoaNativeImportReport$, () => exports.OssieImportReport$, () => exports.MetricRecordsImportReport$, () => exports.ImportOsiOutput$, () => exports.MetricImportValidationReport$]
];
exports.GetSystemHealth$ = [9, n6, _GSHe,
    { [_ht]: ["GET", "/system-health", 200] }, () => __Unit, () => exports.GetSystemHealthOutput$
];
exports.HealthCheck$ = [9, n6, _HC,
    { [_ht]: ["GET", "/health", 200] }, () => __Unit, () => exports.HealthCheckOutput$
];
exports.CreateGrant$ = [9, n3, _CGr,
    { [_ht]: ["POST", "/namespaces/{namespaceId}/grants", 200] }, () => exports.CreateGrantInput$, () => exports.CreateGrantOutput$
];
exports.CreatePlatformGrant$ = [9, n3, _CPG,
    { [_ht]: ["POST", "/grants", 200] }, () => exports.CreatePlatformGrantInput$, () => exports.CreatePlatformGrantOutput$
];
exports.DeleteGrant$ = [9, n3, _DG,
    { [_ht]: ["DELETE", "/namespaces/{namespaceId}/grants/{grantId}", 200] }, () => exports.DeleteGrantInput$, () => exports.DeleteGrantOutput$
];
exports.DeletePlatformGrant$ = [9, n3, _DPG,
    { [_ht]: ["DELETE", "/grants/{grantId}", 200] }, () => exports.DeletePlatformGrantInput$, () => exports.DeletePlatformGrantOutput$
];
exports.ListNamespaceGrants$ = [9, n3, _LNG,
    { [_ht]: ["GET", "/namespaces/{namespaceId}/grants", 200] }, () => exports.ListNamespaceGrantsInput$, () => exports.ListNamespaceGrantsOutput$
];
exports.ListPlatformGrants$ = [9, n3, _LPG,
    { [_ht]: ["GET", "/grants", 200] }, () => exports.ListPlatformGrantsInput$, () => exports.ListPlatformGrantsOutput$
];
exports.ListPrincipalGrants$ = [9, n3, _LPGi,
    { [_ht]: ["GET", "/principals/{principalId}/grants", 200] }, () => exports.ListPrincipalGrantsInput$, () => exports.ListPrincipalGrantsOutput$
];
exports.ApplyStudioChanges$ = [9, n1, _ASC,
    { [_ht]: ["POST", "/namespaces/{namespaceId}/proposals/{proposalId}/studio/changes", 200] }, () => exports.ApplyStudioChangesInput$, () => exports.ApplyStudioChangesOutput$
];
exports.ApplyStudioChangeSet$ = [9, n1, _ASCS,
    { [_ht]: ["POST", "/namespaces/{namespaceId}/proposals/{proposalId}/studio/changesets/{changeSetId}/apply", 200] }, () => exports.ApplyStudioChangeSetInput$, () => exports.ApplyStudioChangeSetOutput$
];
exports.CheckStudioQuestion$ = [9, n1, _CSQ,
    { [_ht]: ["POST", "/namespaces/{namespaceId}/proposals/{proposalId}/studio/questions/{questionId}/check", 202] }, () => exports.CheckStudioQuestionInput$, () => exports.CheckStudioQuestionOutput$
];
exports.DeleteStudioQuestion$ = [9, n1, _DSQ,
    { [_ht]: ["DELETE", "/namespaces/{namespaceId}/studio/questions/{questionId}", 204] }, () => exports.DeleteStudioQuestionInput$, () => exports.DeleteStudioQuestionOutput$
];
exports.DiscardStudioChangeSet$ = [9, n1, _DSCS,
    { [_ht]: ["POST", "/namespaces/{namespaceId}/proposals/{proposalId}/studio/changesets/{changeSetId}/discard", 200] }, () => exports.DiscardStudioChangeSetInput$, () => exports.DiscardStudioChangeSetOutput$
];
exports.GetStudioAcceptPreview$ = [9, n1, _GSAP,
    { [_ht]: ["GET", "/namespaces/{namespaceId}/proposals/{proposalId}/studio/accept-preview", 200] }, () => exports.GetStudioAcceptPreviewInput$, () => exports.GetStudioAcceptPreviewOutput$
];
exports.GetStudioChecks$ = [9, n1, _GSC,
    { [_ht]: ["GET", "/namespaces/{namespaceId}/proposals/{proposalId}/studio/checks", 200] }, () => exports.GetStudioChecksInput$, () => exports.GetStudioChecksOutput$
];
exports.GetStudioDraft$ = [9, n1, _GSD,
    { [_ht]: ["GET", "/namespaces/{namespaceId}/proposals/{proposalId}/studio", 200] }, () => exports.GetStudioDraftInput$, () => exports.GetStudioDraftOutput$
];
exports.GetStudioGraph$ = [9, n1, _GSG,
    { [_ht]: ["GET", "/namespaces/{namespaceId}/proposals/{proposalId}/studio/graph", 200] }, () => exports.GetStudioGraphInput$, () => exports.GetStudioGraphOutput$
];
exports.GetStudioTerm$ = [9, n1, _GST,
    { [_ht]: ["GET", "/namespaces/{namespaceId}/proposals/{proposalId}/studio/term", 200] }, () => exports.GetStudioTermInput$, () => exports.GetStudioTermOutput$
];
exports.ListStudioChangeSets$ = [9, n1, _LSCS,
    { [_ht]: ["GET", "/namespaces/{namespaceId}/proposals/{proposalId}/studio/changesets", 200] }, () => exports.ListStudioChangeSetsInput$, () => exports.ListStudioChangeSetsOutput$
];
exports.ListStudioEvents$ = [9, n1, _LSE,
    { [_ht]: ["GET", "/namespaces/{namespaceId}/proposals/{proposalId}/studio/events", 200] }, () => exports.ListStudioEventsInput$, () => exports.ListStudioEventsOutput$
];
exports.ListStudioHistory$ = [9, n1, _LSH,
    { [_ht]: ["GET", "/namespaces/{namespaceId}/proposals/{proposalId}/studio/history", 200] }, () => exports.ListStudioHistoryInput$, () => exports.ListStudioHistoryOutput$
];
exports.ListStudioQuestions$ = [9, n1, _LSQ,
    { [_ht]: ["GET", "/namespaces/{namespaceId}/studio/questions", 200] }, () => exports.ListStudioQuestionsInput$, () => exports.ListStudioQuestionsOutput$
];
exports.OpenStudioDraft$ = [9, n1, _OSD,
    { [_ht]: ["POST", "/namespaces/{namespaceId}/proposals/{proposalId}/studio", 200] }, () => exports.OpenStudioDraftInput$, () => exports.OpenStudioDraftOutput$
];
exports.PreviewStudioChangeSet$ = [9, n1, _PSCS,
    { [_ht]: ["GET", "/namespaces/{namespaceId}/proposals/{proposalId}/studio/changesets/{changeSetId}/preview", 200] }, () => exports.PreviewStudioChangeSetInput$, () => exports.PreviewStudioChangeSetOutput$
];
exports.PutStudioQuestion$ = [9, n1, _PSQ,
    { [_ht]: ["PUT", "/namespaces/{namespaceId}/studio/questions/{questionId}", 200] }, () => exports.PutStudioQuestionInput$, () => exports.PutStudioQuestionOutput$
];
exports.RebaseStudioDraft$ = [9, n1, _RSD,
    { [_ht]: ["POST", "/namespaces/{namespaceId}/proposals/{proposalId}/studio/rebase", 200] }, () => exports.RebaseStudioDraftInput$, () => exports.RebaseStudioDraftOutput$
];
exports.RedoStudioChange$ = [9, n1, _RSC,
    { [_ht]: ["POST", "/namespaces/{namespaceId}/proposals/{proposalId}/studio/redo", 200] }, () => exports.RedoStudioChangeInput$, () => exports.RedoStudioChangeOutput$
];
exports.RunStudioQuery$ = [9, n1, _RSQ,
    { [_ht]: ["POST", "/namespaces/{namespaceId}/proposals/{proposalId}/studio/queries", 200] }, () => exports.RunStudioQueryInput$, () => exports.RunStudioQueryOutput$
];
exports.SearchStudioTerms$ = [9, n1, _SSTe,
    { [_ht]: ["GET", "/namespaces/{namespaceId}/proposals/{proposalId}/studio/terms", 200] }, () => exports.SearchStudioTermsInput$, () => exports.SearchStudioTermsOutput$
];
exports.SendStudioMessage$ = [9, n1, _SSM,
    { [_ht]: ["POST", "/namespaces/{namespaceId}/proposals/{proposalId}/studio/messages", 202] }, () => exports.SendStudioMessageInput$, () => exports.SendStudioMessageOutput$
];
exports.SuggestStudioQuestions$ = [9, n1, _SSQu,
    { [_ht]: ["POST", "/namespaces/{namespaceId}/proposals/{proposalId}/studio/question-suggestions", 202] }, () => exports.SuggestStudioQuestionsInput$, () => exports.SuggestStudioQuestionsOutput$
];
exports.UndoStudioChange$ = [9, n1, _USC,
    { [_ht]: ["POST", "/namespaces/{namespaceId}/proposals/{proposalId}/studio/undo", 200] }, () => exports.UndoStudioChangeInput$, () => exports.UndoStudioChangeOutput$
];
exports.BulkDeleteMetrics$ = [9, n7, _BDM,
    { [_ht]: ["POST", "/namespaces/{namespaceId}/bulk-delete-metrics", 200] }, () => exports.BulkDeleteMetricsInput$, () => exports.BulkDeleteMetricsOutput$
];
exports.CompileMetrics$ = [9, n7, _CMom,
    { [_ht]: ["POST", "/namespaces/{namespaceId}/evaluate-metrics/compile", 200] }, () => exports.CompileMetricsInput$, () => exports.CompileMetricsOutput$
];
exports.CreateMetric$ = [9, n7, _CMr,
    { [_ht]: ["POST", "/namespaces/{namespaceId}/metrics", 201] }, () => exports.CreateMetricInput$, () => exports.CreateMetricOutput$
];
exports.DeleteMetric$ = [9, n7, _DM,
    { [_ht]: ["DELETE", "/namespaces/{namespaceId}/metrics/{name}", 204] }, () => exports.DeleteMetricInput$, () => __Unit
];
exports.DeleteSegment$ = [9, n7, _DS,
    { [_ht]: ["DELETE", "/namespaces/{namespaceId}/segments/{segmentId}", 204] }, () => exports.DeleteSegmentInput$, () => __Unit
];
exports.EvaluateMetrics$ = [9, n7, _EM,
    { [_ht]: ["POST", "/namespaces/{namespaceId}/evaluate-metrics", 200] }, () => exports.EvaluateMetricsInput$, () => exports.EvaluateMetricsOutput$
];
exports.ExportMetrics$ = [9, n7, _EMx,
    { [_ht]: ["GET", "/namespaces/{namespaceId}/export-metrics", 200] }, () => exports.ExportMetricsInput$, () => exports.ExportMetricsOutput$
];
exports.ExportOsi$ = [9, n7, _EO,
    { [_ht]: ["GET", "/namespaces/{namespaceId}/export-osi", 200] }, () => exports.ExportOsiInput$, () => exports.ExportOsiOutput$
];
exports.GetEvaluateCatalog$ = [9, n7, _GEC,
    { [_ht]: ["GET", "/namespaces/{namespaceId}/evaluate-metrics/catalog", 200] }, () => exports.GetEvaluateCatalogInput$, () => exports.GetEvaluateCatalogOutput$
];
exports.GetImportJob$ = [9, n7, _GIJ,
    { [_ht]: ["GET", "/namespaces/{namespaceId}/import-jobs/{jobId}", 200] }, () => exports.GetImportJobInput$, () => exports.ImportJobOutput$
];
exports.GetMetric$ = [9, n7, _GM,
    { [_ht]: ["GET", "/namespaces/{namespaceId}/metrics/{name}", 200] }, () => exports.GetMetricInput$, () => exports.GetMetricOutput$
];
exports.GetOsiUploadUrl$ = [9, n7, _GOUU,
    { [_ht]: ["POST", "/namespaces/{namespaceId}/import-osi/upload-url", 200] }, () => exports.GetOsiUploadUrlInput$, () => exports.GetOsiUploadUrlOutput$
];
exports.GetSegment$ = [9, n7, _GSe,
    { [_ht]: ["GET", "/namespaces/{namespaceId}/segments/{segmentId}", 200] }, () => exports.GetSegmentInput$, () => exports.GetSegmentOutput$
];
exports.ImportMetrics$ = [9, n7, _IM,
    { [_ht]: ["POST", "/namespaces/{namespaceId}/import-metrics", 200] }, () => exports.ImportMetricsInput$, () => exports.ImportMetricsOutput$
];
exports.ImportOsi$ = [9, n7, _IO,
    { [_ht]: ["POST", "/namespaces/{namespaceId}/import-osi", 200] }, () => exports.ImportOsiInput$, () => exports.ImportOsiOutput$
];
exports.ListMetrics$ = [9, n7, _LM,
    { [_ht]: ["GET", "/namespaces/{namespaceId}/metrics", 200] }, () => exports.ListMetricsInput$, () => exports.ListMetricsOutput$
];
exports.ListSegments$ = [9, n7, _LS,
    { [_ht]: ["GET", "/namespaces/{namespaceId}/segments", 200] }, () => exports.ListSegmentsInput$, () => exports.ListSegmentsOutput$
];
exports.UpdateMetric$ = [9, n7, _UM,
    { [_ht]: ["PUT", "/namespaces/{namespaceId}/metrics/{name}", 200] }, () => exports.UpdateMetricInput$, () => exports.UpdateMetricOutput$
];
exports.ValidateMetric$ = [9, n7, _VM,
    { [_ht]: ["POST", "/namespaces/{namespaceId}/metrics/validate", 200] }, () => exports.ValidateMetricInput$, () => exports.ValidateMetricOutput$
];
exports.CreateNamespace$ = [9, n4, _CN,
    { [_ht]: ["POST", "/namespaces", 201] }, () => exports.CreateNamespaceInput$, () => exports.CreateNamespaceOutput$
];
exports.DeleteNamespace$ = [9, n4, _DN,
    { [_ht]: ["DELETE", "/namespaces/{namespaceId}", 202] }, () => exports.DeleteNamespaceInput$, () => exports.DeleteNamespaceOutput$
];
exports.GetNamespace$ = [9, n4, _GNe,
    { [_ht]: ["GET", "/namespaces/{namespaceId}", 200] }, () => exports.GetNamespaceInput$, () => exports.GetNamespaceOutput$
];
exports.ListNamespaces$ = [9, n4, _LN,
    { [_ht]: ["GET", "/namespaces", 200] }, () => exports.ListNamespacesInput$, () => exports.ListNamespacesOutput$
];
exports.UpdateNamespace$ = [9, n4, _UN,
    { [_ht]: ["PUT", "/namespaces/{namespaceId}", 200] }, () => exports.UpdateNamespaceInput$, () => exports.UpdateNamespaceOutput$
];
exports.UpdateNamespaceStatus$ = [9, n4, _UNS,
    { [_ht]: ["PATCH", "/namespaces/{namespaceId}/status", 200] }, () => exports.UpdateNamespaceStatusInput$, () => exports.UpdateNamespaceStatusOutput$
];
exports.DeleteOntology$ = [9, n2, _DO,
    { [_ht]: ["DELETE", "/namespaces/{namespaceId}/ontologies", 202] }, () => exports.DeleteOntologyInput$, () => __Unit
];
exports.DeployOntologyVersion$ = [9, n2, _DOV,
    { [_ht]: ["POST", "/namespaces/{namespaceId}/ontology/versions/{version}/deploy", 202] }, () => exports.DeployOntologyVersionInput$, () => exports.DeployOntologyVersionOutput$
];
exports.DownloadOntology$ = [9, n2, _DOo,
    { [_ht]: ["GET", "/namespaces/{namespaceId}/ontologies/{ontologyId}/download", 200] }, () => exports.DownloadOntologyInput$, () => exports.DownloadOntologyOutput$
];
exports.FetchOntology$ = [9, n2, _FO,
    { [_ht]: ["POST", "/namespaces/{namespaceId}/ontologies/{ontologyId}/fetch", 200] }, () => exports.FetchOntologyInput$, () => exports.FetchOntologyOutput$
];
exports.GetGraphClass$ = [9, n2, _GGC,
    { [_ht]: ["GET", "/namespaces/{namespaceId}/graph/class", 200] }, () => exports.GetGraphClassInput$, () => exports.GraphVertex$
];
exports.GetGraphDatatypeProperty$ = [9, n2, _GGDP,
    { [_ht]: ["GET", "/namespaces/{namespaceId}/graph/datatype-property", 200] }, () => exports.GetGraphDatatypePropertyInput$, () => exports.GraphVertex$
];
exports.GetGraphObjectProperty$ = [9, n2, _GGOP,
    { [_ht]: ["GET", "/namespaces/{namespaceId}/graph/object-property", 200] }, () => exports.GetGraphObjectPropertyInput$, () => exports.GraphVertex$
];
exports.GetIngestStatus$ = [9, n2, _GIS,
    { [_ht]: ["GET", "/namespaces/{namespaceId}/ontologies/{ontologyId}/ingest-status/{jobId}", 200] }, () => exports.GetIngestStatusInput$, () => exports.GetIngestStatusOutput$
];
exports.GetOntology$ = [9, n2, _GO,
    { [_ht]: ["GET", "/namespaces/{namespaceId}/ontologies/{ontologyId}", 200] }, () => exports.GetOntologyInput$, () => exports.GetOntologyOutput$
];
exports.GetOntologyDeployment$ = [9, n2, _GOD,
    { [_ht]: ["GET", "/namespaces/{namespaceId}/ontology/deployments/{deploymentId}", 200] }, () => exports.GetOntologyDeploymentInput$, () => exports.OntologyDeployment$
];
exports.GetOntologyOverview$ = [9, n2, _GOOe,
    { [_ht]: ["GET", "/namespaces/{namespaceId}/graph/ontology-overview", 200] }, () => exports.GetOntologyOverviewInput$, () => exports.OntologyOverview$
];
exports.GetOntologyUploadUrl$ = [9, n2, _GOUUe,
    { [_ht]: ["POST", "/namespaces/{namespaceId}/ontologies/upload-url", 200] }, () => exports.GetOntologyUploadUrlInput$, () => exports.GetOntologyUploadUrlOutput$
];
exports.GetOntologyVersion$ = [9, n2, _GOV,
    { [_ht]: ["GET", "/namespaces/{namespaceId}/ontology/versions/{version}", 200] }, () => exports.GetOntologyVersionInput$, () => exports.GetOntologyVersionOutput$
];
exports.GraphSearch$ = [9, n2, _GSr,
    { [_ht]: ["GET", "/namespaces/{namespaceId}/graph/search", 200] }, () => exports.GraphSearchInput$, () => exports.GraphSearchOutput$
];
exports.IngestOntologyFromS3$ = [9, n2, _IOFS,
    { [_ht]: ["POST", "/namespaces/{namespaceId}/ontologies/{ontologyId}/ingest-from-s3", 202] }, () => exports.IngestOntologyFromS3Input$, () => exports.IngestOntologyFromS3Output$
];
exports.ListOntologies$ = [9, n2, _LO,
    { [_ht]: ["GET", "/namespaces/{namespaceId}/ontologies", 200] }, () => exports.ListOntologiesInput$, () => exports.ListOntologiesOutput$
];
exports.ListOntologyVersions$ = [9, n2, _LOV,
    { [_ht]: ["GET", "/namespaces/{namespaceId}/ontology/versions", 200] }, () => exports.ListOntologyVersionsInput$, () => exports.ListOntologyVersionsOutput$
];
exports.UploadOntology$ = [9, n2, _UO,
    { [_ht]: ["POST", "/namespaces/{namespaceId}/ontologies/{ontologyId}/upload", 200] }, () => exports.UploadOntologyInput$, () => exports.UploadOntologyOutput$
];
exports.AcceptProposal$ = [9, n8, _AP,
    { [_ht]: ["POST", "/namespaces/{namespaceId}/proposals/{proposalId}/accept", 202] }, () => exports.AcceptProposalInput$, () => exports.AcceptProposalOutput$
];
exports.CancelProposal$ = [9, n8, _CP,
    { [_ht]: ["POST", "/namespaces/{namespaceId}/proposals/{proposalId}/cancel", 200] }, () => exports.CancelProposalInput$, () => exports.CancelProposalOutput$
];
exports.CompileConstraints$ = [9, n8, _CC,
    { [_ht]: ["POST", "/namespaces/{namespaceId}/proposals/{proposalId}/compile-constraints", 200] }, () => exports.CompileConstraintsInput$, () => exports.CompileConstraintsOutput$
];
exports.CreateRule$ = [9, n8, _CR,
    { [_ht]: ["POST", "/namespaces/{namespaceId}/rules", 201] }, () => exports.CreateRuleInput$, () => exports.CreateRuleOutput$
];
exports.DeleteRule$ = [9, n8, _DR,
    { [_ht]: ["DELETE", "/namespaces/{namespaceId}/rules/{ruleId}", 204] }, () => exports.DeleteRuleInput$, () => exports.DeleteRuleOutput$
];
exports.DraftRule$ = [9, n8, _DRr,
    { [_ht]: ["POST", "/namespaces/{namespaceId}/rules/draft", 200] }, () => exports.DraftRuleInput$, () => exports.DraftRuleOutput$
];
exports.DryRunRules$ = [9, n8, _DRR,
    { [_ht]: ["POST", "/namespaces/{namespaceId}/rules/dry-run", 202] }, () => exports.DryRunRulesInput$, () => exports.DryRunRulesOutput$
];
exports.GetDryRunRulesJob$ = [9, n8, _GDRRJ,
    { [_ht]: ["GET", "/namespaces/{namespaceId}/rules/dry-run/jobs/{jobId}", 200] }, () => exports.GetDryRunRulesJobInput$, () => exports.GetDryRunRulesJobOutput$
];
exports.GetInductionJob$ = [9, n8, _GIJe,
    { [_ht]: ["GET", "/namespaces/{namespaceId}/induce/jobs/{jobId}", 200] }, () => exports.GetInductionJobInput$, () => exports.GetInductionJobOutput$
];
exports.GetInferConstraintsJob$ = [9, n8, _GICJ,
    { [_ht]: ["GET", "/namespaces/{namespaceId}/proposals/{proposalId}/infer-constraints/jobs/{jobId}", 200] }, () => exports.GetInferConstraintsJobInput$, () => exports.GetInferConstraintsJobOutput$
];
exports.GetInferRulesJob$ = [9, n8, _GIRJ,
    { [_ht]: ["GET", "/namespaces/{namespaceId}/rules/infer/jobs/{jobId}", 200] }, () => exports.GetInferRulesJobInput$, () => exports.GetInferRulesJobOutput$
];
exports.GetProposal$ = [9, n8, _GPe,
    { [_ht]: ["GET", "/namespaces/{namespaceId}/proposals/{proposalId}", 200] }, () => exports.GetProposalInput$, () => exports.GetProposalOutput$
];
exports.GetProposalUploadUrls$ = [9, n8, _GPUU,
    { [_ht]: ["POST", "/namespaces/{namespaceId}/proposals/{proposalId}/upload-url", 200] }, () => exports.GetProposalUploadUrlsInput$, () => exports.GetProposalUploadUrlsOutput$
];
exports.GetProposalValidationJob$ = [9, n8, _GPVJ,
    { [_ht]: ["GET", "/namespaces/{namespaceId}/proposals/{proposalId}/validate/jobs/{jobId}", 200] }, () => exports.GetProposalValidationJobInput$, () => exports.GetProposalValidationJobOutput$
];
exports.GetRule$ = [9, n8, _GR,
    { [_ht]: ["GET", "/namespaces/{namespaceId}/rules/{ruleId}", 200] }, () => exports.GetRuleInput$, () => exports.GetRuleOutput$
];
exports.GetRuleImportJob$ = [9, n8, _GRIJ,
    { [_ht]: ["GET", "/namespaces/{namespaceId}/rules/import/jobs/{jobId}", 200] }, () => exports.GetRuleImportJobInput$, () => exports.GetRuleImportJobOutput$
];
exports.GetRuleTurtle$ = [9, n8, _GRT,
    { [_ht]: ["GET", "/namespaces/{namespaceId}/rules/{ruleId}/turtle", 200] }, () => exports.GetRuleTurtleInput$, () => exports.GetRuleTurtleOutput$
];
exports.GetRuleUploadUrl$ = [9, n8, _GRUU,
    { [_ht]: ["POST", "/namespaces/{namespaceId}/rules/import/upload-url", 200] }, () => exports.GetRuleUploadUrlInput$, () => exports.GetRuleUploadUrlOutput$
];
exports.ImportRules$ = [9, n8, _IRm,
    { [_ht]: ["POST", "/namespaces/{namespaceId}/rules/import", 202] }, () => exports.ImportRulesInput$, () => exports.ImportRulesOutput$
];
exports.InferConstraints$ = [9, n8, _IC,
    { [_ht]: ["POST", "/namespaces/{namespaceId}/proposals/{proposalId}/infer-constraints", 202] }, () => exports.InferConstraintsInput$, () => exports.InferConstraintsOutput$
];
exports.InferRules$ = [9, n8, _IRn,
    { [_ht]: ["POST", "/namespaces/{namespaceId}/rules/infer", 202] }, () => exports.InferRulesInput$, () => exports.InferRulesOutput$
];
exports.ListFoundationalOntologies$ = [9, n8, _LFO,
    { [_ht]: ["GET", "/namespaces/{namespaceId}/ontology/foundational", 200] }, () => exports.ListFoundationalOntologiesInput$, () => exports.ListFoundationalOntologiesOutput$
];
exports.ListInducedDatasources$ = [9, n8, _LID,
    { [_ht]: ["GET", "/namespaces/{namespaceId}/induce/datasources/induced", 200] }, () => exports.ListInducedDatasourcesInput$, () => exports.ListInducedDatasourcesOutput$
];
exports.ListInductionJobs$ = [9, n8, _LIJ,
    { [_ht]: ["GET", "/namespaces/{namespaceId}/induce/jobs", 200] }, () => exports.ListInductionJobsInput$, () => exports.ListInductionJobsOutput$
];
exports.ListProposals$ = [9, n8, _LP,
    { [_ht]: ["GET", "/namespaces/{namespaceId}/proposals", 200] }, () => exports.ListProposalsInput$, () => exports.ListProposalsOutput$
];
exports.ListRules$ = [9, n8, _LR,
    { [_ht]: ["GET", "/namespaces/{namespaceId}/rules", 200] }, () => exports.ListRulesInput$, () => exports.ListRulesOutput$
];
exports.LoadFoundationalOntology$ = [9, n8, _LFOo,
    { [_ht]: ["POST", "/namespaces/{namespaceId}/ontology/foundational/{key}/load", 202] }, () => exports.LoadFoundationalOntologyInput$, () => exports.LoadFoundationalOntologyOutput$
];
exports.PublishRules$ = [9, n8, _PR,
    { [_ht]: ["POST", "/namespaces/{namespaceId}/rules/publish", 200] }, () => exports.PublishRulesInput$, () => exports.PublishRulesOutput$
];
exports.RejectProposals$ = [9, n8, _RP,
    { [_ht]: ["POST", "/namespaces/{namespaceId}/proposals/reject", 200] }, () => exports.RejectProposalsInput$, () => exports.RejectProposalsOutput$
];
exports.RepairProposalDatatypes$ = [9, n8, _RPD,
    { [_ht]: ["POST", "/namespaces/{namespaceId}/proposals/{proposalId}/repair-datatypes", 200] }, () => exports.RepairProposalDatatypesInput$, () => exports.RepairProposalDatatypesOutput$
];
exports.StartInduction$ = [9, n8, _SI,
    { [_ht]: ["POST", "/namespaces/{namespaceId}/induce", 202] }, () => exports.StartInductionInput$, () => exports.StartInductionOutput$
];
exports.UpdateProposal$ = [9, n8, _UP,
    { [_ht]: ["POST", "/namespaces/{namespaceId}/proposals/update", 200] }, () => exports.UpdateProposalInput$, () => exports.UpdateProposalOutput$
];
exports.UpdateRule$ = [9, n8, _UR,
    { [_ht]: ["PUT", "/namespaces/{namespaceId}/rules/{ruleId}", 200] }, () => exports.UpdateRuleInput$, () => exports.UpdateRuleOutput$
];
exports.ValidateProposal$ = [9, n8, _VP,
    { [_ht]: ["POST", "/namespaces/{namespaceId}/proposals/{proposalId}/validate", 202] }, () => exports.ValidateProposalInput$, () => exports.ValidateProposalOutput$
];
exports.GetNamespaceRole$ = [9, n9, _GNR,
    { [_ht]: ["GET", "/namespaces/{namespaceId}/roles/{roleId}", 200] }, () => exports.GetNamespaceRoleInput$, () => exports.GetNamespaceRoleOutput$
];
exports.ListNamespaceRoles$ = [9, n9, _LNR,
    { [_ht]: ["GET", "/namespaces/{namespaceId}/roles", 200] }, () => exports.ListNamespaceRolesInput$, () => exports.ListNamespaceRolesOutput$
];
exports.ListPlatformRoles$ = [9, n9, _LPR,
    { [_ht]: ["GET", "/roles", 200] }, () => exports.ListPlatformRolesInput$, () => exports.ListPlatformRolesOutput$
];
exports.ApproveSource$ = [9, n5, _AS,
    { [_ht]: ["POST", "/namespaces/{namespaceId}/sources/{sourceId}/approve", 202] }, () => exports.ApproveSourceInput$, () => exports.ApproveSourceOutput$
];
exports.CreateSource$ = [9, n5, _CS,
    { [_ht]: ["POST", "/namespaces/{namespaceId}/sources", 200] }, () => exports.CreateSourceOperationInput$, () => exports.CreateSourceOperationOutput$
];
exports.DeleteSource$ = [9, n5, _DSe,
    { [_ht]: ["DELETE", "/namespaces/{namespaceId}/sources/{sourceId}", 200] }, () => exports.DeleteSourceInput$, () => exports.DeleteSourceOutput$
];
exports.GetSource$ = [9, n5, _GSet,
    { [_ht]: ["GET", "/namespaces/{namespaceId}/sources/{sourceId}", 200] }, () => exports.GetSourceOperationInput$, () => exports.GetSourceOperationOutput$
];
exports.GetSourceScanJob$ = [9, n5, _GSSJ,
    { [_ht]: ["GET", "/namespaces/{namespaceId}/sources/{sourceId}/scan/{jobId}", 200] }, () => exports.GetSourceScanJobInput$, () => exports.GetSourceScanJobOutput$
];
exports.GetSourceTable$ = [9, n5, _GSTe,
    { [_ht]: ["GET", "/namespaces/{namespaceId}/sources/{sourceId}/tables/{tableId}", 200] }, () => exports.GetSourceTableInput$, () => exports.GetSourceTableOutput$
];
exports.GetSourceUploadUrls$ = [9, n5, _GSUU,
    { [_ht]: ["POST", "/namespaces/{namespaceId}/sources/upload-urls", 200] }, () => exports.GetSourceUploadUrlsInput$, () => exports.GetSourceUploadUrlsOutput$
];
exports.KeepRescanRemoval$ = [9, n5, _KRR,
    { [_ht]: ["PUT", "/namespaces/{namespaceId}/sources/{sourceId}/tables/{tableId}/keep", 200] }, () => exports.KeepRescanRemovalInput$, () => exports.KeepRescanRemovalOutput$
];
exports.ListSources$ = [9, n5, _LSi,
    { [_ht]: ["GET", "/namespaces/{namespaceId}/sources", 200] }, () => exports.ListSourcesInput$, () => exports.ListSourcesOutput$
];
exports.ListSourceScanJobs$ = [9, n5, _LSSJ,
    { [_ht]: ["GET", "/namespaces/{namespaceId}/sources/{sourceId}/scan", 200] }, () => exports.ListSourceScanJobsInput$, () => exports.ListSourceScanJobsOutput$
];
exports.ListSourceTables$ = [9, n5, _LST,
    { [_ht]: ["GET", "/namespaces/{namespaceId}/sources/{sourceId}/tables", 200] }, () => exports.ListSourceTablesInput$, () => exports.ListSourceTablesOutput$
];
exports.PutSourceEventRescan$ = [9, n5, _PSER,
    { [_ht]: ["PUT", "/namespaces/{namespaceId}/sources/{sourceId}/event-rescan", 200] }, () => exports.PutSourceEventRescanInput$, () => exports.PutSourceEventRescanOutput$
];
exports.PutSourceRescanSchedule$ = [9, n5, _PSRS,
    { [_ht]: ["PUT", "/namespaces/{namespaceId}/sources/{sourceId}/rescan-schedule", 200] }, () => exports.PutSourceRescanScheduleInput$, () => exports.PutSourceRescanScheduleOutput$
];
exports.RejectSource$ = [9, n5, _RSej,
    { [_ht]: ["POST", "/namespaces/{namespaceId}/sources/{sourceId}/reject", 202] }, () => exports.RejectSourceInput$, () => exports.RejectSourceOutput$
];
exports.RescanSource$ = [9, n5, _RSes,
    { [_ht]: ["POST", "/namespaces/{namespaceId}/sources/{sourceId}/rescan", 200] }, () => exports.RescanSourceInput$, () => exports.RescanSourceOutput$
];
exports.ReviewSourceColumn$ = [9, n5, _RSCe,
    { [_ht]: ["PUT", "/namespaces/{namespaceId}/sources/{sourceId}/tables/{tableId}/columns/{columnName}/review", 200] }, () => exports.ReviewSourceColumnInput$, () => exports.ReviewSourceColumnOutput$
];
exports.ReviewSourceTable$ = [9, n5, _RST,
    { [_ht]: ["PUT", "/namespaces/{namespaceId}/sources/{sourceId}/tables/{tableId}/review", 200] }, () => exports.ReviewSourceTableInput$, () => exports.ReviewSourceTableOutput$
];
exports.StopSourceIngestion$ = [9, n5, _SSI,
    { [_ht]: ["POST", "/namespaces/{namespaceId}/sources/{sourceId}/stop", 202] }, () => exports.StopSourceIngestionInput$, () => exports.StopSourceIngestionOutput$
];
exports.UpdateSourceColumnMetadata$ = [9, n5, _USCM,
    { [_ht]: ["PATCH", "/namespaces/{namespaceId}/sources/{sourceId}/tables/{tableId}/columns/{columnName}/metadata", 200] }, () => exports.UpdateSourceColumnMetadataInput$, () => exports.UpdateSourceColumnMetadataOutput$
];
exports.UpdateSourceMetadata$ = [9, n5, _USM,
    { [_ht]: ["PUT", "/namespaces/{namespaceId}/sources/{sourceId}/metadata", 200] }, () => exports.UpdateSourceMetadataInput$, () => exports.UpdateSourceMetadataOutput$
];
exports.UpdateSourceTableKeys$ = [9, n5, _USTK,
    { [_ht]: ["PATCH", "/namespaces/{namespaceId}/sources/{sourceId}/tables/{tableId}/keys", 200] }, () => exports.UpdateSourceTableKeysInput$, () => exports.UpdateSourceTableKeysOutput$
];
exports.UpdateSourceTableMetadata$ = [9, n5, _USTM,
    { [_ht]: ["PATCH", "/namespaces/{namespaceId}/sources/{sourceId}/tables/{tableId}/metadata", 200] }, () => exports.UpdateSourceTableMetadataInput$, () => exports.UpdateSourceTableMetadataOutput$
];
