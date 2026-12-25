"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ControlPlaneService = void 0;
const smithy_client_1 = require("@smithy/smithy-client");
const AcceptProposalCommand_1 = require("./commands/AcceptProposalCommand");
const ApplyStudioChangesCommand_1 = require("./commands/ApplyStudioChangesCommand");
const ApplyStudioChangeSetCommand_1 = require("./commands/ApplyStudioChangeSetCommand");
const ApproveSourceCommand_1 = require("./commands/ApproveSourceCommand");
const BulkDeleteMetricsCommand_1 = require("./commands/BulkDeleteMetricsCommand");
const CancelProposalCommand_1 = require("./commands/CancelProposalCommand");
const CheckStudioQuestionCommand_1 = require("./commands/CheckStudioQuestionCommand");
const CompileConstraintsCommand_1 = require("./commands/CompileConstraintsCommand");
const CompileMetricsCommand_1 = require("./commands/CompileMetricsCommand");
const CreateGrantCommand_1 = require("./commands/CreateGrantCommand");
const CreateMetricCommand_1 = require("./commands/CreateMetricCommand");
const CreateNamespaceCommand_1 = require("./commands/CreateNamespaceCommand");
const CreatePlatformGrantCommand_1 = require("./commands/CreatePlatformGrantCommand");
const CreateRuleCommand_1 = require("./commands/CreateRuleCommand");
const CreateSourceCommand_1 = require("./commands/CreateSourceCommand");
const DeleteGrantCommand_1 = require("./commands/DeleteGrantCommand");
const DeleteMetricCommand_1 = require("./commands/DeleteMetricCommand");
const DeleteNamespaceCommand_1 = require("./commands/DeleteNamespaceCommand");
const DeleteOntologyCommand_1 = require("./commands/DeleteOntologyCommand");
const DeletePlatformGrantCommand_1 = require("./commands/DeletePlatformGrantCommand");
const DeleteRuleCommand_1 = require("./commands/DeleteRuleCommand");
const DeleteSegmentCommand_1 = require("./commands/DeleteSegmentCommand");
const DeleteSourceCommand_1 = require("./commands/DeleteSourceCommand");
const DeleteStudioQuestionCommand_1 = require("./commands/DeleteStudioQuestionCommand");
const DeployOntologyVersionCommand_1 = require("./commands/DeployOntologyVersionCommand");
const DiscardStudioChangeSetCommand_1 = require("./commands/DiscardStudioChangeSetCommand");
const DownloadOntologyCommand_1 = require("./commands/DownloadOntologyCommand");
const DraftRuleCommand_1 = require("./commands/DraftRuleCommand");
const DryRunRulesCommand_1 = require("./commands/DryRunRulesCommand");
const EvaluateMetricsCommand_1 = require("./commands/EvaluateMetricsCommand");
const ExportMetricsCommand_1 = require("./commands/ExportMetricsCommand");
const ExportOsiCommand_1 = require("./commands/ExportOsiCommand");
const FetchOntologyCommand_1 = require("./commands/FetchOntologyCommand");
const GetDryRunRulesJobCommand_1 = require("./commands/GetDryRunRulesJobCommand");
const GetEvaluateCatalogCommand_1 = require("./commands/GetEvaluateCatalogCommand");
const GetGraphClassCommand_1 = require("./commands/GetGraphClassCommand");
const GetGraphDatatypePropertyCommand_1 = require("./commands/GetGraphDatatypePropertyCommand");
const GetGraphObjectPropertyCommand_1 = require("./commands/GetGraphObjectPropertyCommand");
const GetImportJobCommand_1 = require("./commands/GetImportJobCommand");
const GetInductionJobCommand_1 = require("./commands/GetInductionJobCommand");
const GetInferConstraintsJobCommand_1 = require("./commands/GetInferConstraintsJobCommand");
const GetInferRulesJobCommand_1 = require("./commands/GetInferRulesJobCommand");
const GetIngestStatusCommand_1 = require("./commands/GetIngestStatusCommand");
const GetMetricCommand_1 = require("./commands/GetMetricCommand");
const GetNamespaceCommand_1 = require("./commands/GetNamespaceCommand");
const GetNamespaceRoleCommand_1 = require("./commands/GetNamespaceRoleCommand");
const GetOntologyCommand_1 = require("./commands/GetOntologyCommand");
const GetOntologyDeploymentCommand_1 = require("./commands/GetOntologyDeploymentCommand");
const GetOntologyOverviewCommand_1 = require("./commands/GetOntologyOverviewCommand");
const GetOntologyUploadUrlCommand_1 = require("./commands/GetOntologyUploadUrlCommand");
const GetOntologyVersionCommand_1 = require("./commands/GetOntologyVersionCommand");
const GetOsiUploadUrlCommand_1 = require("./commands/GetOsiUploadUrlCommand");
const GetProposalCommand_1 = require("./commands/GetProposalCommand");
const GetProposalUploadUrlsCommand_1 = require("./commands/GetProposalUploadUrlsCommand");
const GetProposalValidationJobCommand_1 = require("./commands/GetProposalValidationJobCommand");
const GetRuleCommand_1 = require("./commands/GetRuleCommand");
const GetRuleImportJobCommand_1 = require("./commands/GetRuleImportJobCommand");
const GetRuleTurtleCommand_1 = require("./commands/GetRuleTurtleCommand");
const GetRuleUploadUrlCommand_1 = require("./commands/GetRuleUploadUrlCommand");
const GetSegmentCommand_1 = require("./commands/GetSegmentCommand");
const GetSourceCommand_1 = require("./commands/GetSourceCommand");
const GetSourceScanJobCommand_1 = require("./commands/GetSourceScanJobCommand");
const GetSourceTableCommand_1 = require("./commands/GetSourceTableCommand");
const GetSourceUploadUrlsCommand_1 = require("./commands/GetSourceUploadUrlsCommand");
const GetStudioAcceptPreviewCommand_1 = require("./commands/GetStudioAcceptPreviewCommand");
const GetStudioChecksCommand_1 = require("./commands/GetStudioChecksCommand");
const GetStudioDraftCommand_1 = require("./commands/GetStudioDraftCommand");
const GetStudioGraphCommand_1 = require("./commands/GetStudioGraphCommand");
const GetStudioTermCommand_1 = require("./commands/GetStudioTermCommand");
const GetSystemHealthCommand_1 = require("./commands/GetSystemHealthCommand");
const GraphSearchCommand_1 = require("./commands/GraphSearchCommand");
const HealthCheckCommand_1 = require("./commands/HealthCheckCommand");
const ImportMetricsCommand_1 = require("./commands/ImportMetricsCommand");
const ImportOsiCommand_1 = require("./commands/ImportOsiCommand");
const ImportRulesCommand_1 = require("./commands/ImportRulesCommand");
const InferConstraintsCommand_1 = require("./commands/InferConstraintsCommand");
const InferRulesCommand_1 = require("./commands/InferRulesCommand");
const IngestOntologyFromS3Command_1 = require("./commands/IngestOntologyFromS3Command");
const KeepRescanRemovalCommand_1 = require("./commands/KeepRescanRemovalCommand");
const ListFoundationalOntologiesCommand_1 = require("./commands/ListFoundationalOntologiesCommand");
const ListInducedDatasourcesCommand_1 = require("./commands/ListInducedDatasourcesCommand");
const ListInductionJobsCommand_1 = require("./commands/ListInductionJobsCommand");
const ListMetricsCommand_1 = require("./commands/ListMetricsCommand");
const ListNamespaceGrantsCommand_1 = require("./commands/ListNamespaceGrantsCommand");
const ListNamespaceRolesCommand_1 = require("./commands/ListNamespaceRolesCommand");
const ListNamespacesCommand_1 = require("./commands/ListNamespacesCommand");
const ListOntologiesCommand_1 = require("./commands/ListOntologiesCommand");
const ListOntologyVersionsCommand_1 = require("./commands/ListOntologyVersionsCommand");
const ListPlatformGrantsCommand_1 = require("./commands/ListPlatformGrantsCommand");
const ListPlatformRolesCommand_1 = require("./commands/ListPlatformRolesCommand");
const ListPrincipalGrantsCommand_1 = require("./commands/ListPrincipalGrantsCommand");
const ListProposalsCommand_1 = require("./commands/ListProposalsCommand");
const ListRulesCommand_1 = require("./commands/ListRulesCommand");
const ListSegmentsCommand_1 = require("./commands/ListSegmentsCommand");
const ListSourceScanJobsCommand_1 = require("./commands/ListSourceScanJobsCommand");
const ListSourcesCommand_1 = require("./commands/ListSourcesCommand");
const ListSourceTablesCommand_1 = require("./commands/ListSourceTablesCommand");
const ListStudioChangeSetsCommand_1 = require("./commands/ListStudioChangeSetsCommand");
const ListStudioEventsCommand_1 = require("./commands/ListStudioEventsCommand");
const ListStudioHistoryCommand_1 = require("./commands/ListStudioHistoryCommand");
const ListStudioQuestionsCommand_1 = require("./commands/ListStudioQuestionsCommand");
const LoadFoundationalOntologyCommand_1 = require("./commands/LoadFoundationalOntologyCommand");
const OpenStudioDraftCommand_1 = require("./commands/OpenStudioDraftCommand");
const PreviewStudioChangeSetCommand_1 = require("./commands/PreviewStudioChangeSetCommand");
const PublishRulesCommand_1 = require("./commands/PublishRulesCommand");
const PutSourceEventRescanCommand_1 = require("./commands/PutSourceEventRescanCommand");
const PutSourceRescanScheduleCommand_1 = require("./commands/PutSourceRescanScheduleCommand");
const PutStudioQuestionCommand_1 = require("./commands/PutStudioQuestionCommand");
const RebaseStudioDraftCommand_1 = require("./commands/RebaseStudioDraftCommand");
const RedoStudioChangeCommand_1 = require("./commands/RedoStudioChangeCommand");
const RejectProposalsCommand_1 = require("./commands/RejectProposalsCommand");
const RejectSourceCommand_1 = require("./commands/RejectSourceCommand");
const RepairProposalDatatypesCommand_1 = require("./commands/RepairProposalDatatypesCommand");
const RescanSourceCommand_1 = require("./commands/RescanSourceCommand");
const ReviewSourceColumnCommand_1 = require("./commands/ReviewSourceColumnCommand");
const ReviewSourceTableCommand_1 = require("./commands/ReviewSourceTableCommand");
const RunStudioQueryCommand_1 = require("./commands/RunStudioQueryCommand");
const SearchStudioTermsCommand_1 = require("./commands/SearchStudioTermsCommand");
const SendStudioMessageCommand_1 = require("./commands/SendStudioMessageCommand");
const StartInductionCommand_1 = require("./commands/StartInductionCommand");
const StopSourceIngestionCommand_1 = require("./commands/StopSourceIngestionCommand");
const SuggestStudioQuestionsCommand_1 = require("./commands/SuggestStudioQuestionsCommand");
const UndoStudioChangeCommand_1 = require("./commands/UndoStudioChangeCommand");
const UpdateMetricCommand_1 = require("./commands/UpdateMetricCommand");
const UpdateNamespaceCommand_1 = require("./commands/UpdateNamespaceCommand");
const UpdateNamespaceStatusCommand_1 = require("./commands/UpdateNamespaceStatusCommand");
const UpdateProposalCommand_1 = require("./commands/UpdateProposalCommand");
const UpdateRuleCommand_1 = require("./commands/UpdateRuleCommand");
const UpdateSourceColumnMetadataCommand_1 = require("./commands/UpdateSourceColumnMetadataCommand");
const UpdateSourceMetadataCommand_1 = require("./commands/UpdateSourceMetadataCommand");
const UpdateSourceTableKeysCommand_1 = require("./commands/UpdateSourceTableKeysCommand");
const UpdateSourceTableMetadataCommand_1 = require("./commands/UpdateSourceTableMetadataCommand");
const UploadOntologyCommand_1 = require("./commands/UploadOntologyCommand");
const ValidateMetricCommand_1 = require("./commands/ValidateMetricCommand");
const ValidateProposalCommand_1 = require("./commands/ValidateProposalCommand");
const ControlPlaneServiceClient_1 = require("./ControlPlaneServiceClient");
const ListInducedDatasourcesPaginator_1 = require("./pagination/ListInducedDatasourcesPaginator");
const ListInductionJobsPaginator_1 = require("./pagination/ListInductionJobsPaginator");
const ListMetricsPaginator_1 = require("./pagination/ListMetricsPaginator");
const ListNamespaceGrantsPaginator_1 = require("./pagination/ListNamespaceGrantsPaginator");
const ListNamespacesPaginator_1 = require("./pagination/ListNamespacesPaginator");
const ListOntologiesPaginator_1 = require("./pagination/ListOntologiesPaginator");
const ListOntologyVersionsPaginator_1 = require("./pagination/ListOntologyVersionsPaginator");
const ListPlatformGrantsPaginator_1 = require("./pagination/ListPlatformGrantsPaginator");
const ListPrincipalGrantsPaginator_1 = require("./pagination/ListPrincipalGrantsPaginator");
const ListProposalsPaginator_1 = require("./pagination/ListProposalsPaginator");
const ListSourceScanJobsPaginator_1 = require("./pagination/ListSourceScanJobsPaginator");
const ListSourcesPaginator_1 = require("./pagination/ListSourcesPaginator");
const ListSourceTablesPaginator_1 = require("./pagination/ListSourceTablesPaginator");
const ListStudioChangeSetsPaginator_1 = require("./pagination/ListStudioChangeSetsPaginator");
const ListStudioHistoryPaginator_1 = require("./pagination/ListStudioHistoryPaginator");
const ListStudioQuestionsPaginator_1 = require("./pagination/ListStudioQuestionsPaginator");
const commands = {
    GetSystemHealthCommand: GetSystemHealthCommand_1.GetSystemHealthCommand,
    HealthCheckCommand: HealthCheckCommand_1.HealthCheckCommand,
    CreateGrantCommand: CreateGrantCommand_1.CreateGrantCommand,
    CreatePlatformGrantCommand: CreatePlatformGrantCommand_1.CreatePlatformGrantCommand,
    DeleteGrantCommand: DeleteGrantCommand_1.DeleteGrantCommand,
    DeletePlatformGrantCommand: DeletePlatformGrantCommand_1.DeletePlatformGrantCommand,
    ListNamespaceGrantsCommand: ListNamespaceGrantsCommand_1.ListNamespaceGrantsCommand,
    ListPlatformGrantsCommand: ListPlatformGrantsCommand_1.ListPlatformGrantsCommand,
    ListPrincipalGrantsCommand: ListPrincipalGrantsCommand_1.ListPrincipalGrantsCommand,
    ApplyStudioChangesCommand: ApplyStudioChangesCommand_1.ApplyStudioChangesCommand,
    ApplyStudioChangeSetCommand: ApplyStudioChangeSetCommand_1.ApplyStudioChangeSetCommand,
    CheckStudioQuestionCommand: CheckStudioQuestionCommand_1.CheckStudioQuestionCommand,
    DeleteStudioQuestionCommand: DeleteStudioQuestionCommand_1.DeleteStudioQuestionCommand,
    DiscardStudioChangeSetCommand: DiscardStudioChangeSetCommand_1.DiscardStudioChangeSetCommand,
    GetStudioAcceptPreviewCommand: GetStudioAcceptPreviewCommand_1.GetStudioAcceptPreviewCommand,
    GetStudioChecksCommand: GetStudioChecksCommand_1.GetStudioChecksCommand,
    GetStudioDraftCommand: GetStudioDraftCommand_1.GetStudioDraftCommand,
    GetStudioGraphCommand: GetStudioGraphCommand_1.GetStudioGraphCommand,
    GetStudioTermCommand: GetStudioTermCommand_1.GetStudioTermCommand,
    ListStudioChangeSetsCommand: ListStudioChangeSetsCommand_1.ListStudioChangeSetsCommand,
    ListStudioEventsCommand: ListStudioEventsCommand_1.ListStudioEventsCommand,
    ListStudioHistoryCommand: ListStudioHistoryCommand_1.ListStudioHistoryCommand,
    ListStudioQuestionsCommand: ListStudioQuestionsCommand_1.ListStudioQuestionsCommand,
    OpenStudioDraftCommand: OpenStudioDraftCommand_1.OpenStudioDraftCommand,
    PreviewStudioChangeSetCommand: PreviewStudioChangeSetCommand_1.PreviewStudioChangeSetCommand,
    PutStudioQuestionCommand: PutStudioQuestionCommand_1.PutStudioQuestionCommand,
    RebaseStudioDraftCommand: RebaseStudioDraftCommand_1.RebaseStudioDraftCommand,
    RedoStudioChangeCommand: RedoStudioChangeCommand_1.RedoStudioChangeCommand,
    RunStudioQueryCommand: RunStudioQueryCommand_1.RunStudioQueryCommand,
    SearchStudioTermsCommand: SearchStudioTermsCommand_1.SearchStudioTermsCommand,
    SendStudioMessageCommand: SendStudioMessageCommand_1.SendStudioMessageCommand,
    SuggestStudioQuestionsCommand: SuggestStudioQuestionsCommand_1.SuggestStudioQuestionsCommand,
    UndoStudioChangeCommand: UndoStudioChangeCommand_1.UndoStudioChangeCommand,
    BulkDeleteMetricsCommand: BulkDeleteMetricsCommand_1.BulkDeleteMetricsCommand,
    CompileMetricsCommand: CompileMetricsCommand_1.CompileMetricsCommand,
    CreateMetricCommand: CreateMetricCommand_1.CreateMetricCommand,
    DeleteMetricCommand: DeleteMetricCommand_1.DeleteMetricCommand,
    DeleteSegmentCommand: DeleteSegmentCommand_1.DeleteSegmentCommand,
    EvaluateMetricsCommand: EvaluateMetricsCommand_1.EvaluateMetricsCommand,
    ExportMetricsCommand: ExportMetricsCommand_1.ExportMetricsCommand,
    ExportOsiCommand: ExportOsiCommand_1.ExportOsiCommand,
    GetEvaluateCatalogCommand: GetEvaluateCatalogCommand_1.GetEvaluateCatalogCommand,
    GetImportJobCommand: GetImportJobCommand_1.GetImportJobCommand,
    GetMetricCommand: GetMetricCommand_1.GetMetricCommand,
    GetOsiUploadUrlCommand: GetOsiUploadUrlCommand_1.GetOsiUploadUrlCommand,
    GetSegmentCommand: GetSegmentCommand_1.GetSegmentCommand,
    ImportMetricsCommand: ImportMetricsCommand_1.ImportMetricsCommand,
    ImportOsiCommand: ImportOsiCommand_1.ImportOsiCommand,
    ListMetricsCommand: ListMetricsCommand_1.ListMetricsCommand,
    ListSegmentsCommand: ListSegmentsCommand_1.ListSegmentsCommand,
    UpdateMetricCommand: UpdateMetricCommand_1.UpdateMetricCommand,
    ValidateMetricCommand: ValidateMetricCommand_1.ValidateMetricCommand,
    CreateNamespaceCommand: CreateNamespaceCommand_1.CreateNamespaceCommand,
    DeleteNamespaceCommand: DeleteNamespaceCommand_1.DeleteNamespaceCommand,
    GetNamespaceCommand: GetNamespaceCommand_1.GetNamespaceCommand,
    ListNamespacesCommand: ListNamespacesCommand_1.ListNamespacesCommand,
    UpdateNamespaceCommand: UpdateNamespaceCommand_1.UpdateNamespaceCommand,
    UpdateNamespaceStatusCommand: UpdateNamespaceStatusCommand_1.UpdateNamespaceStatusCommand,
    DeleteOntologyCommand: DeleteOntologyCommand_1.DeleteOntologyCommand,
    DeployOntologyVersionCommand: DeployOntologyVersionCommand_1.DeployOntologyVersionCommand,
    DownloadOntologyCommand: DownloadOntologyCommand_1.DownloadOntologyCommand,
    FetchOntologyCommand: FetchOntologyCommand_1.FetchOntologyCommand,
    GetGraphClassCommand: GetGraphClassCommand_1.GetGraphClassCommand,
    GetGraphDatatypePropertyCommand: GetGraphDatatypePropertyCommand_1.GetGraphDatatypePropertyCommand,
    GetGraphObjectPropertyCommand: GetGraphObjectPropertyCommand_1.GetGraphObjectPropertyCommand,
    GetIngestStatusCommand: GetIngestStatusCommand_1.GetIngestStatusCommand,
    GetOntologyCommand: GetOntologyCommand_1.GetOntologyCommand,
    GetOntologyDeploymentCommand: GetOntologyDeploymentCommand_1.GetOntologyDeploymentCommand,
    GetOntologyOverviewCommand: GetOntologyOverviewCommand_1.GetOntologyOverviewCommand,
    GetOntologyUploadUrlCommand: GetOntologyUploadUrlCommand_1.GetOntologyUploadUrlCommand,
    GetOntologyVersionCommand: GetOntologyVersionCommand_1.GetOntologyVersionCommand,
    GraphSearchCommand: GraphSearchCommand_1.GraphSearchCommand,
    IngestOntologyFromS3Command: IngestOntologyFromS3Command_1.IngestOntologyFromS3Command,
    ListOntologiesCommand: ListOntologiesCommand_1.ListOntologiesCommand,
    ListOntologyVersionsCommand: ListOntologyVersionsCommand_1.ListOntologyVersionsCommand,
    UploadOntologyCommand: UploadOntologyCommand_1.UploadOntologyCommand,
    AcceptProposalCommand: AcceptProposalCommand_1.AcceptProposalCommand,
    CancelProposalCommand: CancelProposalCommand_1.CancelProposalCommand,
    CompileConstraintsCommand: CompileConstraintsCommand_1.CompileConstraintsCommand,
    CreateRuleCommand: CreateRuleCommand_1.CreateRuleCommand,
    DeleteRuleCommand: DeleteRuleCommand_1.DeleteRuleCommand,
    DraftRuleCommand: DraftRuleCommand_1.DraftRuleCommand,
    DryRunRulesCommand: DryRunRulesCommand_1.DryRunRulesCommand,
    GetDryRunRulesJobCommand: GetDryRunRulesJobCommand_1.GetDryRunRulesJobCommand,
    GetInductionJobCommand: GetInductionJobCommand_1.GetInductionJobCommand,
    GetInferConstraintsJobCommand: GetInferConstraintsJobCommand_1.GetInferConstraintsJobCommand,
    GetInferRulesJobCommand: GetInferRulesJobCommand_1.GetInferRulesJobCommand,
    GetProposalCommand: GetProposalCommand_1.GetProposalCommand,
    GetProposalUploadUrlsCommand: GetProposalUploadUrlsCommand_1.GetProposalUploadUrlsCommand,
    GetProposalValidationJobCommand: GetProposalValidationJobCommand_1.GetProposalValidationJobCommand,
    GetRuleCommand: GetRuleCommand_1.GetRuleCommand,
    GetRuleImportJobCommand: GetRuleImportJobCommand_1.GetRuleImportJobCommand,
    GetRuleTurtleCommand: GetRuleTurtleCommand_1.GetRuleTurtleCommand,
    GetRuleUploadUrlCommand: GetRuleUploadUrlCommand_1.GetRuleUploadUrlCommand,
    ImportRulesCommand: ImportRulesCommand_1.ImportRulesCommand,
    InferConstraintsCommand: InferConstraintsCommand_1.InferConstraintsCommand,
    InferRulesCommand: InferRulesCommand_1.InferRulesCommand,
    ListFoundationalOntologiesCommand: ListFoundationalOntologiesCommand_1.ListFoundationalOntologiesCommand,
    ListInducedDatasourcesCommand: ListInducedDatasourcesCommand_1.ListInducedDatasourcesCommand,
    ListInductionJobsCommand: ListInductionJobsCommand_1.ListInductionJobsCommand,
    ListProposalsCommand: ListProposalsCommand_1.ListProposalsCommand,
    ListRulesCommand: ListRulesCommand_1.ListRulesCommand,
    LoadFoundationalOntologyCommand: LoadFoundationalOntologyCommand_1.LoadFoundationalOntologyCommand,
    PublishRulesCommand: PublishRulesCommand_1.PublishRulesCommand,
    RejectProposalsCommand: RejectProposalsCommand_1.RejectProposalsCommand,
    RepairProposalDatatypesCommand: RepairProposalDatatypesCommand_1.RepairProposalDatatypesCommand,
    StartInductionCommand: StartInductionCommand_1.StartInductionCommand,
    UpdateProposalCommand: UpdateProposalCommand_1.UpdateProposalCommand,
    UpdateRuleCommand: UpdateRuleCommand_1.UpdateRuleCommand,
    ValidateProposalCommand: ValidateProposalCommand_1.ValidateProposalCommand,
    GetNamespaceRoleCommand: GetNamespaceRoleCommand_1.GetNamespaceRoleCommand,
    ListNamespaceRolesCommand: ListNamespaceRolesCommand_1.ListNamespaceRolesCommand,
    ListPlatformRolesCommand: ListPlatformRolesCommand_1.ListPlatformRolesCommand,
    ApproveSourceCommand: ApproveSourceCommand_1.ApproveSourceCommand,
    CreateSourceCommand: CreateSourceCommand_1.CreateSourceCommand,
    DeleteSourceCommand: DeleteSourceCommand_1.DeleteSourceCommand,
    GetSourceCommand: GetSourceCommand_1.GetSourceCommand,
    GetSourceScanJobCommand: GetSourceScanJobCommand_1.GetSourceScanJobCommand,
    GetSourceTableCommand: GetSourceTableCommand_1.GetSourceTableCommand,
    GetSourceUploadUrlsCommand: GetSourceUploadUrlsCommand_1.GetSourceUploadUrlsCommand,
    KeepRescanRemovalCommand: KeepRescanRemovalCommand_1.KeepRescanRemovalCommand,
    ListSourcesCommand: ListSourcesCommand_1.ListSourcesCommand,
    ListSourceScanJobsCommand: ListSourceScanJobsCommand_1.ListSourceScanJobsCommand,
    ListSourceTablesCommand: ListSourceTablesCommand_1.ListSourceTablesCommand,
    PutSourceEventRescanCommand: PutSourceEventRescanCommand_1.PutSourceEventRescanCommand,
    PutSourceRescanScheduleCommand: PutSourceRescanScheduleCommand_1.PutSourceRescanScheduleCommand,
    RejectSourceCommand: RejectSourceCommand_1.RejectSourceCommand,
    RescanSourceCommand: RescanSourceCommand_1.RescanSourceCommand,
    ReviewSourceColumnCommand: ReviewSourceColumnCommand_1.ReviewSourceColumnCommand,
    ReviewSourceTableCommand: ReviewSourceTableCommand_1.ReviewSourceTableCommand,
    StopSourceIngestionCommand: StopSourceIngestionCommand_1.StopSourceIngestionCommand,
    UpdateSourceColumnMetadataCommand: UpdateSourceColumnMetadataCommand_1.UpdateSourceColumnMetadataCommand,
    UpdateSourceMetadataCommand: UpdateSourceMetadataCommand_1.UpdateSourceMetadataCommand,
    UpdateSourceTableKeysCommand: UpdateSourceTableKeysCommand_1.UpdateSourceTableKeysCommand,
    UpdateSourceTableMetadataCommand: UpdateSourceTableMetadataCommand_1.UpdateSourceTableMetadataCommand,
};
const paginators = {
    paginateListNamespaceGrants: ListNamespaceGrantsPaginator_1.paginateListNamespaceGrants,
    paginateListPlatformGrants: ListPlatformGrantsPaginator_1.paginateListPlatformGrants,
    paginateListPrincipalGrants: ListPrincipalGrantsPaginator_1.paginateListPrincipalGrants,
    paginateListStudioChangeSets: ListStudioChangeSetsPaginator_1.paginateListStudioChangeSets,
    paginateListStudioHistory: ListStudioHistoryPaginator_1.paginateListStudioHistory,
    paginateListStudioQuestions: ListStudioQuestionsPaginator_1.paginateListStudioQuestions,
    paginateListMetrics: ListMetricsPaginator_1.paginateListMetrics,
    paginateListNamespaces: ListNamespacesPaginator_1.paginateListNamespaces,
    paginateListOntologies: ListOntologiesPaginator_1.paginateListOntologies,
    paginateListOntologyVersions: ListOntologyVersionsPaginator_1.paginateListOntologyVersions,
    paginateListInducedDatasources: ListInducedDatasourcesPaginator_1.paginateListInducedDatasources,
    paginateListInductionJobs: ListInductionJobsPaginator_1.paginateListInductionJobs,
    paginateListProposals: ListProposalsPaginator_1.paginateListProposals,
    paginateListSources: ListSourcesPaginator_1.paginateListSources,
    paginateListSourceScanJobs: ListSourceScanJobsPaginator_1.paginateListSourceScanJobs,
    paginateListSourceTables: ListSourceTablesPaginator_1.paginateListSourceTables,
};
class ControlPlaneService extends ControlPlaneServiceClient_1.ControlPlaneServiceClient {
}
exports.ControlPlaneService = ControlPlaneService;
(0, smithy_client_1.createAggregatedClient)(commands, ControlPlaneService, { paginators });
