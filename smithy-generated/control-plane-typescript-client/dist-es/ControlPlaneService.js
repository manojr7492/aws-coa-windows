import { createAggregatedClient } from "@smithy/smithy-client";
import { AcceptProposalCommand, } from "./commands/AcceptProposalCommand";
import { ApplyStudioChangesCommand, } from "./commands/ApplyStudioChangesCommand";
import { ApplyStudioChangeSetCommand, } from "./commands/ApplyStudioChangeSetCommand";
import { ApproveSourceCommand, } from "./commands/ApproveSourceCommand";
import { BulkDeleteMetricsCommand, } from "./commands/BulkDeleteMetricsCommand";
import { CancelProposalCommand, } from "./commands/CancelProposalCommand";
import { CheckStudioQuestionCommand, } from "./commands/CheckStudioQuestionCommand";
import { CompileConstraintsCommand, } from "./commands/CompileConstraintsCommand";
import { CompileMetricsCommand, } from "./commands/CompileMetricsCommand";
import { CreateGrantCommand, } from "./commands/CreateGrantCommand";
import { CreateMetricCommand, } from "./commands/CreateMetricCommand";
import { CreateNamespaceCommand, } from "./commands/CreateNamespaceCommand";
import { CreatePlatformGrantCommand, } from "./commands/CreatePlatformGrantCommand";
import { CreateRuleCommand, } from "./commands/CreateRuleCommand";
import { CreateSourceCommand, } from "./commands/CreateSourceCommand";
import { DeleteGrantCommand, } from "./commands/DeleteGrantCommand";
import { DeleteMetricCommand, } from "./commands/DeleteMetricCommand";
import { DeleteNamespaceCommand, } from "./commands/DeleteNamespaceCommand";
import { DeleteOntologyCommand, } from "./commands/DeleteOntologyCommand";
import { DeletePlatformGrantCommand, } from "./commands/DeletePlatformGrantCommand";
import { DeleteRuleCommand, } from "./commands/DeleteRuleCommand";
import { DeleteSegmentCommand, } from "./commands/DeleteSegmentCommand";
import { DeleteSourceCommand, } from "./commands/DeleteSourceCommand";
import { DeleteStudioQuestionCommand, } from "./commands/DeleteStudioQuestionCommand";
import { DeployOntologyVersionCommand, } from "./commands/DeployOntologyVersionCommand";
import { DiscardStudioChangeSetCommand, } from "./commands/DiscardStudioChangeSetCommand";
import { DownloadOntologyCommand, } from "./commands/DownloadOntologyCommand";
import { DraftRuleCommand } from "./commands/DraftRuleCommand";
import { DryRunRulesCommand, } from "./commands/DryRunRulesCommand";
import { EvaluateMetricsCommand, } from "./commands/EvaluateMetricsCommand";
import { ExportMetricsCommand, } from "./commands/ExportMetricsCommand";
import { ExportOsiCommand } from "./commands/ExportOsiCommand";
import { FetchOntologyCommand, } from "./commands/FetchOntologyCommand";
import { GetDryRunRulesJobCommand, } from "./commands/GetDryRunRulesJobCommand";
import { GetEvaluateCatalogCommand, } from "./commands/GetEvaluateCatalogCommand";
import { GetGraphClassCommand, } from "./commands/GetGraphClassCommand";
import { GetGraphDatatypePropertyCommand, } from "./commands/GetGraphDatatypePropertyCommand";
import { GetGraphObjectPropertyCommand, } from "./commands/GetGraphObjectPropertyCommand";
import { GetImportJobCommand, } from "./commands/GetImportJobCommand";
import { GetInductionJobCommand, } from "./commands/GetInductionJobCommand";
import { GetInferConstraintsJobCommand, } from "./commands/GetInferConstraintsJobCommand";
import { GetInferRulesJobCommand, } from "./commands/GetInferRulesJobCommand";
import { GetIngestStatusCommand, } from "./commands/GetIngestStatusCommand";
import { GetMetricCommand } from "./commands/GetMetricCommand";
import { GetNamespaceCommand, } from "./commands/GetNamespaceCommand";
import { GetNamespaceRoleCommand, } from "./commands/GetNamespaceRoleCommand";
import { GetOntologyCommand, } from "./commands/GetOntologyCommand";
import { GetOntologyDeploymentCommand, } from "./commands/GetOntologyDeploymentCommand";
import { GetOntologyOverviewCommand, } from "./commands/GetOntologyOverviewCommand";
import { GetOntologyUploadUrlCommand, } from "./commands/GetOntologyUploadUrlCommand";
import { GetOntologyVersionCommand, } from "./commands/GetOntologyVersionCommand";
import { GetOsiUploadUrlCommand, } from "./commands/GetOsiUploadUrlCommand";
import { GetProposalCommand, } from "./commands/GetProposalCommand";
import { GetProposalUploadUrlsCommand, } from "./commands/GetProposalUploadUrlsCommand";
import { GetProposalValidationJobCommand, } from "./commands/GetProposalValidationJobCommand";
import { GetRuleCommand } from "./commands/GetRuleCommand";
import { GetRuleImportJobCommand, } from "./commands/GetRuleImportJobCommand";
import { GetRuleTurtleCommand, } from "./commands/GetRuleTurtleCommand";
import { GetRuleUploadUrlCommand, } from "./commands/GetRuleUploadUrlCommand";
import { GetSegmentCommand, } from "./commands/GetSegmentCommand";
import { GetSourceCommand } from "./commands/GetSourceCommand";
import { GetSourceScanJobCommand, } from "./commands/GetSourceScanJobCommand";
import { GetSourceTableCommand, } from "./commands/GetSourceTableCommand";
import { GetSourceUploadUrlsCommand, } from "./commands/GetSourceUploadUrlsCommand";
import { GetStudioAcceptPreviewCommand, } from "./commands/GetStudioAcceptPreviewCommand";
import { GetStudioChecksCommand, } from "./commands/GetStudioChecksCommand";
import { GetStudioDraftCommand, } from "./commands/GetStudioDraftCommand";
import { GetStudioGraphCommand, } from "./commands/GetStudioGraphCommand";
import { GetStudioTermCommand, } from "./commands/GetStudioTermCommand";
import { GetSystemHealthCommand, } from "./commands/GetSystemHealthCommand";
import { GraphSearchCommand, } from "./commands/GraphSearchCommand";
import { HealthCheckCommand, } from "./commands/HealthCheckCommand";
import { ImportMetricsCommand, } from "./commands/ImportMetricsCommand";
import { ImportOsiCommand } from "./commands/ImportOsiCommand";
import { ImportRulesCommand, } from "./commands/ImportRulesCommand";
import { InferConstraintsCommand, } from "./commands/InferConstraintsCommand";
import { InferRulesCommand, } from "./commands/InferRulesCommand";
import { IngestOntologyFromS3Command, } from "./commands/IngestOntologyFromS3Command";
import { KeepRescanRemovalCommand, } from "./commands/KeepRescanRemovalCommand";
import { ListFoundationalOntologiesCommand, } from "./commands/ListFoundationalOntologiesCommand";
import { ListInducedDatasourcesCommand, } from "./commands/ListInducedDatasourcesCommand";
import { ListInductionJobsCommand, } from "./commands/ListInductionJobsCommand";
import { ListMetricsCommand, } from "./commands/ListMetricsCommand";
import { ListNamespaceGrantsCommand, } from "./commands/ListNamespaceGrantsCommand";
import { ListNamespaceRolesCommand, } from "./commands/ListNamespaceRolesCommand";
import { ListNamespacesCommand, } from "./commands/ListNamespacesCommand";
import { ListOntologiesCommand, } from "./commands/ListOntologiesCommand";
import { ListOntologyVersionsCommand, } from "./commands/ListOntologyVersionsCommand";
import { ListPlatformGrantsCommand, } from "./commands/ListPlatformGrantsCommand";
import { ListPlatformRolesCommand, } from "./commands/ListPlatformRolesCommand";
import { ListPrincipalGrantsCommand, } from "./commands/ListPrincipalGrantsCommand";
import { ListProposalsCommand, } from "./commands/ListProposalsCommand";
import { ListRulesCommand } from "./commands/ListRulesCommand";
import { ListSegmentsCommand, } from "./commands/ListSegmentsCommand";
import { ListSourceScanJobsCommand, } from "./commands/ListSourceScanJobsCommand";
import { ListSourcesCommand, } from "./commands/ListSourcesCommand";
import { ListSourceTablesCommand, } from "./commands/ListSourceTablesCommand";
import { ListStudioChangeSetsCommand, } from "./commands/ListStudioChangeSetsCommand";
import { ListStudioEventsCommand, } from "./commands/ListStudioEventsCommand";
import { ListStudioHistoryCommand, } from "./commands/ListStudioHistoryCommand";
import { ListStudioQuestionsCommand, } from "./commands/ListStudioQuestionsCommand";
import { LoadFoundationalOntologyCommand, } from "./commands/LoadFoundationalOntologyCommand";
import { OpenStudioDraftCommand, } from "./commands/OpenStudioDraftCommand";
import { PreviewStudioChangeSetCommand, } from "./commands/PreviewStudioChangeSetCommand";
import { PublishRulesCommand, } from "./commands/PublishRulesCommand";
import { PutSourceEventRescanCommand, } from "./commands/PutSourceEventRescanCommand";
import { PutSourceRescanScheduleCommand, } from "./commands/PutSourceRescanScheduleCommand";
import { PutStudioQuestionCommand, } from "./commands/PutStudioQuestionCommand";
import { RebaseStudioDraftCommand, } from "./commands/RebaseStudioDraftCommand";
import { RedoStudioChangeCommand, } from "./commands/RedoStudioChangeCommand";
import { RejectProposalsCommand, } from "./commands/RejectProposalsCommand";
import { RejectSourceCommand, } from "./commands/RejectSourceCommand";
import { RepairProposalDatatypesCommand, } from "./commands/RepairProposalDatatypesCommand";
import { RescanSourceCommand, } from "./commands/RescanSourceCommand";
import { ReviewSourceColumnCommand, } from "./commands/ReviewSourceColumnCommand";
import { ReviewSourceTableCommand, } from "./commands/ReviewSourceTableCommand";
import { RunStudioQueryCommand, } from "./commands/RunStudioQueryCommand";
import { SearchStudioTermsCommand, } from "./commands/SearchStudioTermsCommand";
import { SendStudioMessageCommand, } from "./commands/SendStudioMessageCommand";
import { StartInductionCommand, } from "./commands/StartInductionCommand";
import { StopSourceIngestionCommand, } from "./commands/StopSourceIngestionCommand";
import { SuggestStudioQuestionsCommand, } from "./commands/SuggestStudioQuestionsCommand";
import { UndoStudioChangeCommand, } from "./commands/UndoStudioChangeCommand";
import { UpdateMetricCommand, } from "./commands/UpdateMetricCommand";
import { UpdateNamespaceCommand, } from "./commands/UpdateNamespaceCommand";
import { UpdateNamespaceStatusCommand, } from "./commands/UpdateNamespaceStatusCommand";
import { UpdateProposalCommand, } from "./commands/UpdateProposalCommand";
import { UpdateRuleCommand, } from "./commands/UpdateRuleCommand";
import { UpdateSourceColumnMetadataCommand, } from "./commands/UpdateSourceColumnMetadataCommand";
import { UpdateSourceMetadataCommand, } from "./commands/UpdateSourceMetadataCommand";
import { UpdateSourceTableKeysCommand, } from "./commands/UpdateSourceTableKeysCommand";
import { UpdateSourceTableMetadataCommand, } from "./commands/UpdateSourceTableMetadataCommand";
import { UploadOntologyCommand, } from "./commands/UploadOntologyCommand";
import { ValidateMetricCommand, } from "./commands/ValidateMetricCommand";
import { ValidateProposalCommand, } from "./commands/ValidateProposalCommand";
import { ControlPlaneServiceClient } from "./ControlPlaneServiceClient";
import { paginateListInducedDatasources } from "./pagination/ListInducedDatasourcesPaginator";
import { paginateListInductionJobs } from "./pagination/ListInductionJobsPaginator";
import { paginateListMetrics } from "./pagination/ListMetricsPaginator";
import { paginateListNamespaceGrants } from "./pagination/ListNamespaceGrantsPaginator";
import { paginateListNamespaces } from "./pagination/ListNamespacesPaginator";
import { paginateListOntologies } from "./pagination/ListOntologiesPaginator";
import { paginateListOntologyVersions } from "./pagination/ListOntologyVersionsPaginator";
import { paginateListPlatformGrants } from "./pagination/ListPlatformGrantsPaginator";
import { paginateListPrincipalGrants } from "./pagination/ListPrincipalGrantsPaginator";
import { paginateListProposals } from "./pagination/ListProposalsPaginator";
import { paginateListSourceScanJobs } from "./pagination/ListSourceScanJobsPaginator";
import { paginateListSources } from "./pagination/ListSourcesPaginator";
import { paginateListSourceTables } from "./pagination/ListSourceTablesPaginator";
import { paginateListStudioChangeSets } from "./pagination/ListStudioChangeSetsPaginator";
import { paginateListStudioHistory } from "./pagination/ListStudioHistoryPaginator";
import { paginateListStudioQuestions } from "./pagination/ListStudioQuestionsPaginator";
const commands = {
    GetSystemHealthCommand,
    HealthCheckCommand,
    CreateGrantCommand,
    CreatePlatformGrantCommand,
    DeleteGrantCommand,
    DeletePlatformGrantCommand,
    ListNamespaceGrantsCommand,
    ListPlatformGrantsCommand,
    ListPrincipalGrantsCommand,
    ApplyStudioChangesCommand,
    ApplyStudioChangeSetCommand,
    CheckStudioQuestionCommand,
    DeleteStudioQuestionCommand,
    DiscardStudioChangeSetCommand,
    GetStudioAcceptPreviewCommand,
    GetStudioChecksCommand,
    GetStudioDraftCommand,
    GetStudioGraphCommand,
    GetStudioTermCommand,
    ListStudioChangeSetsCommand,
    ListStudioEventsCommand,
    ListStudioHistoryCommand,
    ListStudioQuestionsCommand,
    OpenStudioDraftCommand,
    PreviewStudioChangeSetCommand,
    PutStudioQuestionCommand,
    RebaseStudioDraftCommand,
    RedoStudioChangeCommand,
    RunStudioQueryCommand,
    SearchStudioTermsCommand,
    SendStudioMessageCommand,
    SuggestStudioQuestionsCommand,
    UndoStudioChangeCommand,
    BulkDeleteMetricsCommand,
    CompileMetricsCommand,
    CreateMetricCommand,
    DeleteMetricCommand,
    DeleteSegmentCommand,
    EvaluateMetricsCommand,
    ExportMetricsCommand,
    ExportOsiCommand,
    GetEvaluateCatalogCommand,
    GetImportJobCommand,
    GetMetricCommand,
    GetOsiUploadUrlCommand,
    GetSegmentCommand,
    ImportMetricsCommand,
    ImportOsiCommand,
    ListMetricsCommand,
    ListSegmentsCommand,
    UpdateMetricCommand,
    ValidateMetricCommand,
    CreateNamespaceCommand,
    DeleteNamespaceCommand,
    GetNamespaceCommand,
    ListNamespacesCommand,
    UpdateNamespaceCommand,
    UpdateNamespaceStatusCommand,
    DeleteOntologyCommand,
    DeployOntologyVersionCommand,
    DownloadOntologyCommand,
    FetchOntologyCommand,
    GetGraphClassCommand,
    GetGraphDatatypePropertyCommand,
    GetGraphObjectPropertyCommand,
    GetIngestStatusCommand,
    GetOntologyCommand,
    GetOntologyDeploymentCommand,
    GetOntologyOverviewCommand,
    GetOntologyUploadUrlCommand,
    GetOntologyVersionCommand,
    GraphSearchCommand,
    IngestOntologyFromS3Command,
    ListOntologiesCommand,
    ListOntologyVersionsCommand,
    UploadOntologyCommand,
    AcceptProposalCommand,
    CancelProposalCommand,
    CompileConstraintsCommand,
    CreateRuleCommand,
    DeleteRuleCommand,
    DraftRuleCommand,
    DryRunRulesCommand,
    GetDryRunRulesJobCommand,
    GetInductionJobCommand,
    GetInferConstraintsJobCommand,
    GetInferRulesJobCommand,
    GetProposalCommand,
    GetProposalUploadUrlsCommand,
    GetProposalValidationJobCommand,
    GetRuleCommand,
    GetRuleImportJobCommand,
    GetRuleTurtleCommand,
    GetRuleUploadUrlCommand,
    ImportRulesCommand,
    InferConstraintsCommand,
    InferRulesCommand,
    ListFoundationalOntologiesCommand,
    ListInducedDatasourcesCommand,
    ListInductionJobsCommand,
    ListProposalsCommand,
    ListRulesCommand,
    LoadFoundationalOntologyCommand,
    PublishRulesCommand,
    RejectProposalsCommand,
    RepairProposalDatatypesCommand,
    StartInductionCommand,
    UpdateProposalCommand,
    UpdateRuleCommand,
    ValidateProposalCommand,
    GetNamespaceRoleCommand,
    ListNamespaceRolesCommand,
    ListPlatformRolesCommand,
    ApproveSourceCommand,
    CreateSourceCommand,
    DeleteSourceCommand,
    GetSourceCommand,
    GetSourceScanJobCommand,
    GetSourceTableCommand,
    GetSourceUploadUrlsCommand,
    KeepRescanRemovalCommand,
    ListSourcesCommand,
    ListSourceScanJobsCommand,
    ListSourceTablesCommand,
    PutSourceEventRescanCommand,
    PutSourceRescanScheduleCommand,
    RejectSourceCommand,
    RescanSourceCommand,
    ReviewSourceColumnCommand,
    ReviewSourceTableCommand,
    StopSourceIngestionCommand,
    UpdateSourceColumnMetadataCommand,
    UpdateSourceMetadataCommand,
    UpdateSourceTableKeysCommand,
    UpdateSourceTableMetadataCommand,
};
const paginators = {
    paginateListNamespaceGrants,
    paginateListPlatformGrants,
    paginateListPrincipalGrants,
    paginateListStudioChangeSets,
    paginateListStudioHistory,
    paginateListStudioQuestions,
    paginateListMetrics,
    paginateListNamespaces,
    paginateListOntologies,
    paginateListOntologyVersions,
    paginateListInducedDatasources,
    paginateListInductionJobs,
    paginateListProposals,
    paginateListSources,
    paginateListSourceScanJobs,
    paginateListSourceTables,
};
export class ControlPlaneService extends ControlPlaneServiceClient {
}
createAggregatedClient(commands, ControlPlaneService, { paginators });
