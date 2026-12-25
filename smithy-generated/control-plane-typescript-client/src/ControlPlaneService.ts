// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/smithy-client";
import type { HttpHandlerOptions as __HttpHandlerOptions, PaginationConfiguration, Paginator } from "@smithy/types";

import {
  type AcceptProposalCommandInput,
  type AcceptProposalCommandOutput,
  AcceptProposalCommand,
} from "./commands/AcceptProposalCommand";
import {
  type ApplyStudioChangesCommandInput,
  type ApplyStudioChangesCommandOutput,
  ApplyStudioChangesCommand,
} from "./commands/ApplyStudioChangesCommand";
import {
  type ApplyStudioChangeSetCommandInput,
  type ApplyStudioChangeSetCommandOutput,
  ApplyStudioChangeSetCommand,
} from "./commands/ApplyStudioChangeSetCommand";
import {
  type ApproveSourceCommandInput,
  type ApproveSourceCommandOutput,
  ApproveSourceCommand,
} from "./commands/ApproveSourceCommand";
import {
  type BulkDeleteMetricsCommandInput,
  type BulkDeleteMetricsCommandOutput,
  BulkDeleteMetricsCommand,
} from "./commands/BulkDeleteMetricsCommand";
import {
  type CancelProposalCommandInput,
  type CancelProposalCommandOutput,
  CancelProposalCommand,
} from "./commands/CancelProposalCommand";
import {
  type CheckStudioQuestionCommandInput,
  type CheckStudioQuestionCommandOutput,
  CheckStudioQuestionCommand,
} from "./commands/CheckStudioQuestionCommand";
import {
  type CompileConstraintsCommandInput,
  type CompileConstraintsCommandOutput,
  CompileConstraintsCommand,
} from "./commands/CompileConstraintsCommand";
import {
  type CompileMetricsCommandInput,
  type CompileMetricsCommandOutput,
  CompileMetricsCommand,
} from "./commands/CompileMetricsCommand";
import {
  type CreateGrantCommandInput,
  type CreateGrantCommandOutput,
  CreateGrantCommand,
} from "./commands/CreateGrantCommand";
import {
  type CreateMetricCommandInput,
  type CreateMetricCommandOutput,
  CreateMetricCommand,
} from "./commands/CreateMetricCommand";
import {
  type CreateNamespaceCommandInput,
  type CreateNamespaceCommandOutput,
  CreateNamespaceCommand,
} from "./commands/CreateNamespaceCommand";
import {
  type CreatePlatformGrantCommandInput,
  type CreatePlatformGrantCommandOutput,
  CreatePlatformGrantCommand,
} from "./commands/CreatePlatformGrantCommand";
import {
  type CreateRuleCommandInput,
  type CreateRuleCommandOutput,
  CreateRuleCommand,
} from "./commands/CreateRuleCommand";
import {
  type CreateSourceCommandInput,
  type CreateSourceCommandOutput,
  CreateSourceCommand,
} from "./commands/CreateSourceCommand";
import {
  type DeleteGrantCommandInput,
  type DeleteGrantCommandOutput,
  DeleteGrantCommand,
} from "./commands/DeleteGrantCommand";
import {
  type DeleteMetricCommandInput,
  type DeleteMetricCommandOutput,
  DeleteMetricCommand,
} from "./commands/DeleteMetricCommand";
import {
  type DeleteNamespaceCommandInput,
  type DeleteNamespaceCommandOutput,
  DeleteNamespaceCommand,
} from "./commands/DeleteNamespaceCommand";
import {
  type DeleteOntologyCommandInput,
  type DeleteOntologyCommandOutput,
  DeleteOntologyCommand,
} from "./commands/DeleteOntologyCommand";
import {
  type DeletePlatformGrantCommandInput,
  type DeletePlatformGrantCommandOutput,
  DeletePlatformGrantCommand,
} from "./commands/DeletePlatformGrantCommand";
import {
  type DeleteRuleCommandInput,
  type DeleteRuleCommandOutput,
  DeleteRuleCommand,
} from "./commands/DeleteRuleCommand";
import {
  type DeleteSegmentCommandInput,
  type DeleteSegmentCommandOutput,
  DeleteSegmentCommand,
} from "./commands/DeleteSegmentCommand";
import {
  type DeleteSourceCommandInput,
  type DeleteSourceCommandOutput,
  DeleteSourceCommand,
} from "./commands/DeleteSourceCommand";
import {
  type DeleteStudioQuestionCommandInput,
  type DeleteStudioQuestionCommandOutput,
  DeleteStudioQuestionCommand,
} from "./commands/DeleteStudioQuestionCommand";
import {
  type DeployOntologyVersionCommandInput,
  type DeployOntologyVersionCommandOutput,
  DeployOntologyVersionCommand,
} from "./commands/DeployOntologyVersionCommand";
import {
  type DiscardStudioChangeSetCommandInput,
  type DiscardStudioChangeSetCommandOutput,
  DiscardStudioChangeSetCommand,
} from "./commands/DiscardStudioChangeSetCommand";
import {
  type DownloadOntologyCommandInput,
  type DownloadOntologyCommandOutput,
  DownloadOntologyCommand,
} from "./commands/DownloadOntologyCommand";
import { type DraftRuleCommandInput, type DraftRuleCommandOutput, DraftRuleCommand } from "./commands/DraftRuleCommand";
import {
  type DryRunRulesCommandInput,
  type DryRunRulesCommandOutput,
  DryRunRulesCommand,
} from "./commands/DryRunRulesCommand";
import {
  type EvaluateMetricsCommandInput,
  type EvaluateMetricsCommandOutput,
  EvaluateMetricsCommand,
} from "./commands/EvaluateMetricsCommand";
import {
  type ExportMetricsCommandInput,
  type ExportMetricsCommandOutput,
  ExportMetricsCommand,
} from "./commands/ExportMetricsCommand";
import { type ExportOsiCommandInput, type ExportOsiCommandOutput, ExportOsiCommand } from "./commands/ExportOsiCommand";
import {
  type FetchOntologyCommandInput,
  type FetchOntologyCommandOutput,
  FetchOntologyCommand,
} from "./commands/FetchOntologyCommand";
import {
  type GetDryRunRulesJobCommandInput,
  type GetDryRunRulesJobCommandOutput,
  GetDryRunRulesJobCommand,
} from "./commands/GetDryRunRulesJobCommand";
import {
  type GetEvaluateCatalogCommandInput,
  type GetEvaluateCatalogCommandOutput,
  GetEvaluateCatalogCommand,
} from "./commands/GetEvaluateCatalogCommand";
import {
  type GetGraphClassCommandInput,
  type GetGraphClassCommandOutput,
  GetGraphClassCommand,
} from "./commands/GetGraphClassCommand";
import {
  type GetGraphDatatypePropertyCommandInput,
  type GetGraphDatatypePropertyCommandOutput,
  GetGraphDatatypePropertyCommand,
} from "./commands/GetGraphDatatypePropertyCommand";
import {
  type GetGraphObjectPropertyCommandInput,
  type GetGraphObjectPropertyCommandOutput,
  GetGraphObjectPropertyCommand,
} from "./commands/GetGraphObjectPropertyCommand";
import {
  type GetImportJobCommandInput,
  type GetImportJobCommandOutput,
  GetImportJobCommand,
} from "./commands/GetImportJobCommand";
import {
  type GetInductionJobCommandInput,
  type GetInductionJobCommandOutput,
  GetInductionJobCommand,
} from "./commands/GetInductionJobCommand";
import {
  type GetInferConstraintsJobCommandInput,
  type GetInferConstraintsJobCommandOutput,
  GetInferConstraintsJobCommand,
} from "./commands/GetInferConstraintsJobCommand";
import {
  type GetInferRulesJobCommandInput,
  type GetInferRulesJobCommandOutput,
  GetInferRulesJobCommand,
} from "./commands/GetInferRulesJobCommand";
import {
  type GetIngestStatusCommandInput,
  type GetIngestStatusCommandOutput,
  GetIngestStatusCommand,
} from "./commands/GetIngestStatusCommand";
import { type GetMetricCommandInput, type GetMetricCommandOutput, GetMetricCommand } from "./commands/GetMetricCommand";
import {
  type GetNamespaceCommandInput,
  type GetNamespaceCommandOutput,
  GetNamespaceCommand,
} from "./commands/GetNamespaceCommand";
import {
  type GetNamespaceRoleCommandInput,
  type GetNamespaceRoleCommandOutput,
  GetNamespaceRoleCommand,
} from "./commands/GetNamespaceRoleCommand";
import {
  type GetOntologyCommandInput,
  type GetOntologyCommandOutput,
  GetOntologyCommand,
} from "./commands/GetOntologyCommand";
import {
  type GetOntologyDeploymentCommandInput,
  type GetOntologyDeploymentCommandOutput,
  GetOntologyDeploymentCommand,
} from "./commands/GetOntologyDeploymentCommand";
import {
  type GetOntologyOverviewCommandInput,
  type GetOntologyOverviewCommandOutput,
  GetOntologyOverviewCommand,
} from "./commands/GetOntologyOverviewCommand";
import {
  type GetOntologyUploadUrlCommandInput,
  type GetOntologyUploadUrlCommandOutput,
  GetOntologyUploadUrlCommand,
} from "./commands/GetOntologyUploadUrlCommand";
import {
  type GetOntologyVersionCommandInput,
  type GetOntologyVersionCommandOutput,
  GetOntologyVersionCommand,
} from "./commands/GetOntologyVersionCommand";
import {
  type GetOsiUploadUrlCommandInput,
  type GetOsiUploadUrlCommandOutput,
  GetOsiUploadUrlCommand,
} from "./commands/GetOsiUploadUrlCommand";
import {
  type GetProposalCommandInput,
  type GetProposalCommandOutput,
  GetProposalCommand,
} from "./commands/GetProposalCommand";
import {
  type GetProposalUploadUrlsCommandInput,
  type GetProposalUploadUrlsCommandOutput,
  GetProposalUploadUrlsCommand,
} from "./commands/GetProposalUploadUrlsCommand";
import {
  type GetProposalValidationJobCommandInput,
  type GetProposalValidationJobCommandOutput,
  GetProposalValidationJobCommand,
} from "./commands/GetProposalValidationJobCommand";
import { type GetRuleCommandInput, type GetRuleCommandOutput, GetRuleCommand } from "./commands/GetRuleCommand";
import {
  type GetRuleImportJobCommandInput,
  type GetRuleImportJobCommandOutput,
  GetRuleImportJobCommand,
} from "./commands/GetRuleImportJobCommand";
import {
  type GetRuleTurtleCommandInput,
  type GetRuleTurtleCommandOutput,
  GetRuleTurtleCommand,
} from "./commands/GetRuleTurtleCommand";
import {
  type GetRuleUploadUrlCommandInput,
  type GetRuleUploadUrlCommandOutput,
  GetRuleUploadUrlCommand,
} from "./commands/GetRuleUploadUrlCommand";
import {
  type GetSegmentCommandInput,
  type GetSegmentCommandOutput,
  GetSegmentCommand,
} from "./commands/GetSegmentCommand";
import { type GetSourceCommandInput, type GetSourceCommandOutput, GetSourceCommand } from "./commands/GetSourceCommand";
import {
  type GetSourceScanJobCommandInput,
  type GetSourceScanJobCommandOutput,
  GetSourceScanJobCommand,
} from "./commands/GetSourceScanJobCommand";
import {
  type GetSourceTableCommandInput,
  type GetSourceTableCommandOutput,
  GetSourceTableCommand,
} from "./commands/GetSourceTableCommand";
import {
  type GetSourceUploadUrlsCommandInput,
  type GetSourceUploadUrlsCommandOutput,
  GetSourceUploadUrlsCommand,
} from "./commands/GetSourceUploadUrlsCommand";
import {
  type GetStudioAcceptPreviewCommandInput,
  type GetStudioAcceptPreviewCommandOutput,
  GetStudioAcceptPreviewCommand,
} from "./commands/GetStudioAcceptPreviewCommand";
import {
  type GetStudioChecksCommandInput,
  type GetStudioChecksCommandOutput,
  GetStudioChecksCommand,
} from "./commands/GetStudioChecksCommand";
import {
  type GetStudioDraftCommandInput,
  type GetStudioDraftCommandOutput,
  GetStudioDraftCommand,
} from "./commands/GetStudioDraftCommand";
import {
  type GetStudioGraphCommandInput,
  type GetStudioGraphCommandOutput,
  GetStudioGraphCommand,
} from "./commands/GetStudioGraphCommand";
import {
  type GetStudioTermCommandInput,
  type GetStudioTermCommandOutput,
  GetStudioTermCommand,
} from "./commands/GetStudioTermCommand";
import {
  type GetSystemHealthCommandInput,
  type GetSystemHealthCommandOutput,
  GetSystemHealthCommand,
} from "./commands/GetSystemHealthCommand";
import {
  type GraphSearchCommandInput,
  type GraphSearchCommandOutput,
  GraphSearchCommand,
} from "./commands/GraphSearchCommand";
import {
  type HealthCheckCommandInput,
  type HealthCheckCommandOutput,
  HealthCheckCommand,
} from "./commands/HealthCheckCommand";
import {
  type ImportMetricsCommandInput,
  type ImportMetricsCommandOutput,
  ImportMetricsCommand,
} from "./commands/ImportMetricsCommand";
import { type ImportOsiCommandInput, type ImportOsiCommandOutput, ImportOsiCommand } from "./commands/ImportOsiCommand";
import {
  type ImportRulesCommandInput,
  type ImportRulesCommandOutput,
  ImportRulesCommand,
} from "./commands/ImportRulesCommand";
import {
  type InferConstraintsCommandInput,
  type InferConstraintsCommandOutput,
  InferConstraintsCommand,
} from "./commands/InferConstraintsCommand";
import {
  type InferRulesCommandInput,
  type InferRulesCommandOutput,
  InferRulesCommand,
} from "./commands/InferRulesCommand";
import {
  type IngestOntologyFromS3CommandInput,
  type IngestOntologyFromS3CommandOutput,
  IngestOntologyFromS3Command,
} from "./commands/IngestOntologyFromS3Command";
import {
  type KeepRescanRemovalCommandInput,
  type KeepRescanRemovalCommandOutput,
  KeepRescanRemovalCommand,
} from "./commands/KeepRescanRemovalCommand";
import {
  type ListFoundationalOntologiesCommandInput,
  type ListFoundationalOntologiesCommandOutput,
  ListFoundationalOntologiesCommand,
} from "./commands/ListFoundationalOntologiesCommand";
import {
  type ListInducedDatasourcesCommandInput,
  type ListInducedDatasourcesCommandOutput,
  ListInducedDatasourcesCommand,
} from "./commands/ListInducedDatasourcesCommand";
import {
  type ListInductionJobsCommandInput,
  type ListInductionJobsCommandOutput,
  ListInductionJobsCommand,
} from "./commands/ListInductionJobsCommand";
import {
  type ListMetricsCommandInput,
  type ListMetricsCommandOutput,
  ListMetricsCommand,
} from "./commands/ListMetricsCommand";
import {
  type ListNamespaceGrantsCommandInput,
  type ListNamespaceGrantsCommandOutput,
  ListNamespaceGrantsCommand,
} from "./commands/ListNamespaceGrantsCommand";
import {
  type ListNamespaceRolesCommandInput,
  type ListNamespaceRolesCommandOutput,
  ListNamespaceRolesCommand,
} from "./commands/ListNamespaceRolesCommand";
import {
  type ListNamespacesCommandInput,
  type ListNamespacesCommandOutput,
  ListNamespacesCommand,
} from "./commands/ListNamespacesCommand";
import {
  type ListOntologiesCommandInput,
  type ListOntologiesCommandOutput,
  ListOntologiesCommand,
} from "./commands/ListOntologiesCommand";
import {
  type ListOntologyVersionsCommandInput,
  type ListOntologyVersionsCommandOutput,
  ListOntologyVersionsCommand,
} from "./commands/ListOntologyVersionsCommand";
import {
  type ListPlatformGrantsCommandInput,
  type ListPlatformGrantsCommandOutput,
  ListPlatformGrantsCommand,
} from "./commands/ListPlatformGrantsCommand";
import {
  type ListPlatformRolesCommandInput,
  type ListPlatformRolesCommandOutput,
  ListPlatformRolesCommand,
} from "./commands/ListPlatformRolesCommand";
import {
  type ListPrincipalGrantsCommandInput,
  type ListPrincipalGrantsCommandOutput,
  ListPrincipalGrantsCommand,
} from "./commands/ListPrincipalGrantsCommand";
import {
  type ListProposalsCommandInput,
  type ListProposalsCommandOutput,
  ListProposalsCommand,
} from "./commands/ListProposalsCommand";
import { type ListRulesCommandInput, type ListRulesCommandOutput, ListRulesCommand } from "./commands/ListRulesCommand";
import {
  type ListSegmentsCommandInput,
  type ListSegmentsCommandOutput,
  ListSegmentsCommand,
} from "./commands/ListSegmentsCommand";
import {
  type ListSourceScanJobsCommandInput,
  type ListSourceScanJobsCommandOutput,
  ListSourceScanJobsCommand,
} from "./commands/ListSourceScanJobsCommand";
import {
  type ListSourcesCommandInput,
  type ListSourcesCommandOutput,
  ListSourcesCommand,
} from "./commands/ListSourcesCommand";
import {
  type ListSourceTablesCommandInput,
  type ListSourceTablesCommandOutput,
  ListSourceTablesCommand,
} from "./commands/ListSourceTablesCommand";
import {
  type ListStudioChangeSetsCommandInput,
  type ListStudioChangeSetsCommandOutput,
  ListStudioChangeSetsCommand,
} from "./commands/ListStudioChangeSetsCommand";
import {
  type ListStudioEventsCommandInput,
  type ListStudioEventsCommandOutput,
  ListStudioEventsCommand,
} from "./commands/ListStudioEventsCommand";
import {
  type ListStudioHistoryCommandInput,
  type ListStudioHistoryCommandOutput,
  ListStudioHistoryCommand,
} from "./commands/ListStudioHistoryCommand";
import {
  type ListStudioQuestionsCommandInput,
  type ListStudioQuestionsCommandOutput,
  ListStudioQuestionsCommand,
} from "./commands/ListStudioQuestionsCommand";
import {
  type LoadFoundationalOntologyCommandInput,
  type LoadFoundationalOntologyCommandOutput,
  LoadFoundationalOntologyCommand,
} from "./commands/LoadFoundationalOntologyCommand";
import {
  type OpenStudioDraftCommandInput,
  type OpenStudioDraftCommandOutput,
  OpenStudioDraftCommand,
} from "./commands/OpenStudioDraftCommand";
import {
  type PreviewStudioChangeSetCommandInput,
  type PreviewStudioChangeSetCommandOutput,
  PreviewStudioChangeSetCommand,
} from "./commands/PreviewStudioChangeSetCommand";
import {
  type PublishRulesCommandInput,
  type PublishRulesCommandOutput,
  PublishRulesCommand,
} from "./commands/PublishRulesCommand";
import {
  type PutSourceEventRescanCommandInput,
  type PutSourceEventRescanCommandOutput,
  PutSourceEventRescanCommand,
} from "./commands/PutSourceEventRescanCommand";
import {
  type PutSourceRescanScheduleCommandInput,
  type PutSourceRescanScheduleCommandOutput,
  PutSourceRescanScheduleCommand,
} from "./commands/PutSourceRescanScheduleCommand";
import {
  type PutStudioQuestionCommandInput,
  type PutStudioQuestionCommandOutput,
  PutStudioQuestionCommand,
} from "./commands/PutStudioQuestionCommand";
import {
  type RebaseStudioDraftCommandInput,
  type RebaseStudioDraftCommandOutput,
  RebaseStudioDraftCommand,
} from "./commands/RebaseStudioDraftCommand";
import {
  type RedoStudioChangeCommandInput,
  type RedoStudioChangeCommandOutput,
  RedoStudioChangeCommand,
} from "./commands/RedoStudioChangeCommand";
import {
  type RejectProposalsCommandInput,
  type RejectProposalsCommandOutput,
  RejectProposalsCommand,
} from "./commands/RejectProposalsCommand";
import {
  type RejectSourceCommandInput,
  type RejectSourceCommandOutput,
  RejectSourceCommand,
} from "./commands/RejectSourceCommand";
import {
  type RepairProposalDatatypesCommandInput,
  type RepairProposalDatatypesCommandOutput,
  RepairProposalDatatypesCommand,
} from "./commands/RepairProposalDatatypesCommand";
import {
  type RescanSourceCommandInput,
  type RescanSourceCommandOutput,
  RescanSourceCommand,
} from "./commands/RescanSourceCommand";
import {
  type ReviewSourceColumnCommandInput,
  type ReviewSourceColumnCommandOutput,
  ReviewSourceColumnCommand,
} from "./commands/ReviewSourceColumnCommand";
import {
  type ReviewSourceTableCommandInput,
  type ReviewSourceTableCommandOutput,
  ReviewSourceTableCommand,
} from "./commands/ReviewSourceTableCommand";
import {
  type RunStudioQueryCommandInput,
  type RunStudioQueryCommandOutput,
  RunStudioQueryCommand,
} from "./commands/RunStudioQueryCommand";
import {
  type SearchStudioTermsCommandInput,
  type SearchStudioTermsCommandOutput,
  SearchStudioTermsCommand,
} from "./commands/SearchStudioTermsCommand";
import {
  type SendStudioMessageCommandInput,
  type SendStudioMessageCommandOutput,
  SendStudioMessageCommand,
} from "./commands/SendStudioMessageCommand";
import {
  type StartInductionCommandInput,
  type StartInductionCommandOutput,
  StartInductionCommand,
} from "./commands/StartInductionCommand";
import {
  type StopSourceIngestionCommandInput,
  type StopSourceIngestionCommandOutput,
  StopSourceIngestionCommand,
} from "./commands/StopSourceIngestionCommand";
import {
  type SuggestStudioQuestionsCommandInput,
  type SuggestStudioQuestionsCommandOutput,
  SuggestStudioQuestionsCommand,
} from "./commands/SuggestStudioQuestionsCommand";
import {
  type UndoStudioChangeCommandInput,
  type UndoStudioChangeCommandOutput,
  UndoStudioChangeCommand,
} from "./commands/UndoStudioChangeCommand";
import {
  type UpdateMetricCommandInput,
  type UpdateMetricCommandOutput,
  UpdateMetricCommand,
} from "./commands/UpdateMetricCommand";
import {
  type UpdateNamespaceCommandInput,
  type UpdateNamespaceCommandOutput,
  UpdateNamespaceCommand,
} from "./commands/UpdateNamespaceCommand";
import {
  type UpdateNamespaceStatusCommandInput,
  type UpdateNamespaceStatusCommandOutput,
  UpdateNamespaceStatusCommand,
} from "./commands/UpdateNamespaceStatusCommand";
import {
  type UpdateProposalCommandInput,
  type UpdateProposalCommandOutput,
  UpdateProposalCommand,
} from "./commands/UpdateProposalCommand";
import {
  type UpdateRuleCommandInput,
  type UpdateRuleCommandOutput,
  UpdateRuleCommand,
} from "./commands/UpdateRuleCommand";
import {
  type UpdateSourceColumnMetadataCommandInput,
  type UpdateSourceColumnMetadataCommandOutput,
  UpdateSourceColumnMetadataCommand,
} from "./commands/UpdateSourceColumnMetadataCommand";
import {
  type UpdateSourceMetadataCommandInput,
  type UpdateSourceMetadataCommandOutput,
  UpdateSourceMetadataCommand,
} from "./commands/UpdateSourceMetadataCommand";
import {
  type UpdateSourceTableKeysCommandInput,
  type UpdateSourceTableKeysCommandOutput,
  UpdateSourceTableKeysCommand,
} from "./commands/UpdateSourceTableKeysCommand";
import {
  type UpdateSourceTableMetadataCommandInput,
  type UpdateSourceTableMetadataCommandOutput,
  UpdateSourceTableMetadataCommand,
} from "./commands/UpdateSourceTableMetadataCommand";
import {
  type UploadOntologyCommandInput,
  type UploadOntologyCommandOutput,
  UploadOntologyCommand,
} from "./commands/UploadOntologyCommand";
import {
  type ValidateMetricCommandInput,
  type ValidateMetricCommandOutput,
  ValidateMetricCommand,
} from "./commands/ValidateMetricCommand";
import {
  type ValidateProposalCommandInput,
  type ValidateProposalCommandOutput,
  ValidateProposalCommand,
} from "./commands/ValidateProposalCommand";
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

export interface ControlPlaneService {
  /**
   * @see {@link GetSystemHealthCommand}
   */
  getSystemHealth(): Promise<GetSystemHealthCommandOutput>;
  getSystemHealth(
    args: GetSystemHealthCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<GetSystemHealthCommandOutput>;
  getSystemHealth(
    args: GetSystemHealthCommandInput,
    cb: (err: any, data?: GetSystemHealthCommandOutput) => void
  ): void;
  getSystemHealth(
    args: GetSystemHealthCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: GetSystemHealthCommandOutput) => void
  ): void;

  /**
   * @see {@link HealthCheckCommand}
   */
  healthCheck(): Promise<HealthCheckCommandOutput>;
  healthCheck(
    args: HealthCheckCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<HealthCheckCommandOutput>;
  healthCheck(
    args: HealthCheckCommandInput,
    cb: (err: any, data?: HealthCheckCommandOutput) => void
  ): void;
  healthCheck(
    args: HealthCheckCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: HealthCheckCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateGrantCommand}
   */
  createGrant(
    args: CreateGrantCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<CreateGrantCommandOutput>;
  createGrant(
    args: CreateGrantCommandInput,
    cb: (err: any, data?: CreateGrantCommandOutput) => void
  ): void;
  createGrant(
    args: CreateGrantCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: CreateGrantCommandOutput) => void
  ): void;

  /**
   * @see {@link CreatePlatformGrantCommand}
   */
  createPlatformGrant(
    args: CreatePlatformGrantCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<CreatePlatformGrantCommandOutput>;
  createPlatformGrant(
    args: CreatePlatformGrantCommandInput,
    cb: (err: any, data?: CreatePlatformGrantCommandOutput) => void
  ): void;
  createPlatformGrant(
    args: CreatePlatformGrantCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: CreatePlatformGrantCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteGrantCommand}
   */
  deleteGrant(
    args: DeleteGrantCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<DeleteGrantCommandOutput>;
  deleteGrant(
    args: DeleteGrantCommandInput,
    cb: (err: any, data?: DeleteGrantCommandOutput) => void
  ): void;
  deleteGrant(
    args: DeleteGrantCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: DeleteGrantCommandOutput) => void
  ): void;

  /**
   * @see {@link DeletePlatformGrantCommand}
   */
  deletePlatformGrant(
    args: DeletePlatformGrantCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<DeletePlatformGrantCommandOutput>;
  deletePlatformGrant(
    args: DeletePlatformGrantCommandInput,
    cb: (err: any, data?: DeletePlatformGrantCommandOutput) => void
  ): void;
  deletePlatformGrant(
    args: DeletePlatformGrantCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: DeletePlatformGrantCommandOutput) => void
  ): void;

  /**
   * @see {@link ListNamespaceGrantsCommand}
   */
  listNamespaceGrants(
    args: ListNamespaceGrantsCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<ListNamespaceGrantsCommandOutput>;
  listNamespaceGrants(
    args: ListNamespaceGrantsCommandInput,
    cb: (err: any, data?: ListNamespaceGrantsCommandOutput) => void
  ): void;
  listNamespaceGrants(
    args: ListNamespaceGrantsCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: ListNamespaceGrantsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPlatformGrantsCommand}
   */
  listPlatformGrants(): Promise<ListPlatformGrantsCommandOutput>;
  listPlatformGrants(
    args: ListPlatformGrantsCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<ListPlatformGrantsCommandOutput>;
  listPlatformGrants(
    args: ListPlatformGrantsCommandInput,
    cb: (err: any, data?: ListPlatformGrantsCommandOutput) => void
  ): void;
  listPlatformGrants(
    args: ListPlatformGrantsCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: ListPlatformGrantsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPrincipalGrantsCommand}
   */
  listPrincipalGrants(
    args: ListPrincipalGrantsCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<ListPrincipalGrantsCommandOutput>;
  listPrincipalGrants(
    args: ListPrincipalGrantsCommandInput,
    cb: (err: any, data?: ListPrincipalGrantsCommandOutput) => void
  ): void;
  listPrincipalGrants(
    args: ListPrincipalGrantsCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: ListPrincipalGrantsCommandOutput) => void
  ): void;

  /**
   * @see {@link ApplyStudioChangesCommand}
   */
  applyStudioChanges(
    args: ApplyStudioChangesCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<ApplyStudioChangesCommandOutput>;
  applyStudioChanges(
    args: ApplyStudioChangesCommandInput,
    cb: (err: any, data?: ApplyStudioChangesCommandOutput) => void
  ): void;
  applyStudioChanges(
    args: ApplyStudioChangesCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: ApplyStudioChangesCommandOutput) => void
  ): void;

  /**
   * @see {@link ApplyStudioChangeSetCommand}
   */
  applyStudioChangeSet(
    args: ApplyStudioChangeSetCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<ApplyStudioChangeSetCommandOutput>;
  applyStudioChangeSet(
    args: ApplyStudioChangeSetCommandInput,
    cb: (err: any, data?: ApplyStudioChangeSetCommandOutput) => void
  ): void;
  applyStudioChangeSet(
    args: ApplyStudioChangeSetCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: ApplyStudioChangeSetCommandOutput) => void
  ): void;

  /**
   * @see {@link CheckStudioQuestionCommand}
   */
  checkStudioQuestion(
    args: CheckStudioQuestionCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<CheckStudioQuestionCommandOutput>;
  checkStudioQuestion(
    args: CheckStudioQuestionCommandInput,
    cb: (err: any, data?: CheckStudioQuestionCommandOutput) => void
  ): void;
  checkStudioQuestion(
    args: CheckStudioQuestionCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: CheckStudioQuestionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteStudioQuestionCommand}
   */
  deleteStudioQuestion(
    args: DeleteStudioQuestionCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<DeleteStudioQuestionCommandOutput>;
  deleteStudioQuestion(
    args: DeleteStudioQuestionCommandInput,
    cb: (err: any, data?: DeleteStudioQuestionCommandOutput) => void
  ): void;
  deleteStudioQuestion(
    args: DeleteStudioQuestionCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: DeleteStudioQuestionCommandOutput) => void
  ): void;

  /**
   * @see {@link DiscardStudioChangeSetCommand}
   */
  discardStudioChangeSet(
    args: DiscardStudioChangeSetCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<DiscardStudioChangeSetCommandOutput>;
  discardStudioChangeSet(
    args: DiscardStudioChangeSetCommandInput,
    cb: (err: any, data?: DiscardStudioChangeSetCommandOutput) => void
  ): void;
  discardStudioChangeSet(
    args: DiscardStudioChangeSetCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: DiscardStudioChangeSetCommandOutput) => void
  ): void;

  /**
   * @see {@link GetStudioAcceptPreviewCommand}
   */
  getStudioAcceptPreview(
    args: GetStudioAcceptPreviewCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<GetStudioAcceptPreviewCommandOutput>;
  getStudioAcceptPreview(
    args: GetStudioAcceptPreviewCommandInput,
    cb: (err: any, data?: GetStudioAcceptPreviewCommandOutput) => void
  ): void;
  getStudioAcceptPreview(
    args: GetStudioAcceptPreviewCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: GetStudioAcceptPreviewCommandOutput) => void
  ): void;

  /**
   * @see {@link GetStudioChecksCommand}
   */
  getStudioChecks(
    args: GetStudioChecksCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<GetStudioChecksCommandOutput>;
  getStudioChecks(
    args: GetStudioChecksCommandInput,
    cb: (err: any, data?: GetStudioChecksCommandOutput) => void
  ): void;
  getStudioChecks(
    args: GetStudioChecksCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: GetStudioChecksCommandOutput) => void
  ): void;

  /**
   * @see {@link GetStudioDraftCommand}
   */
  getStudioDraft(
    args: GetStudioDraftCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<GetStudioDraftCommandOutput>;
  getStudioDraft(
    args: GetStudioDraftCommandInput,
    cb: (err: any, data?: GetStudioDraftCommandOutput) => void
  ): void;
  getStudioDraft(
    args: GetStudioDraftCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: GetStudioDraftCommandOutput) => void
  ): void;

  /**
   * @see {@link GetStudioGraphCommand}
   */
  getStudioGraph(
    args: GetStudioGraphCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<GetStudioGraphCommandOutput>;
  getStudioGraph(
    args: GetStudioGraphCommandInput,
    cb: (err: any, data?: GetStudioGraphCommandOutput) => void
  ): void;
  getStudioGraph(
    args: GetStudioGraphCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: GetStudioGraphCommandOutput) => void
  ): void;

  /**
   * @see {@link GetStudioTermCommand}
   */
  getStudioTerm(
    args: GetStudioTermCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<GetStudioTermCommandOutput>;
  getStudioTerm(
    args: GetStudioTermCommandInput,
    cb: (err: any, data?: GetStudioTermCommandOutput) => void
  ): void;
  getStudioTerm(
    args: GetStudioTermCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: GetStudioTermCommandOutput) => void
  ): void;

  /**
   * @see {@link ListStudioChangeSetsCommand}
   */
  listStudioChangeSets(
    args: ListStudioChangeSetsCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<ListStudioChangeSetsCommandOutput>;
  listStudioChangeSets(
    args: ListStudioChangeSetsCommandInput,
    cb: (err: any, data?: ListStudioChangeSetsCommandOutput) => void
  ): void;
  listStudioChangeSets(
    args: ListStudioChangeSetsCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: ListStudioChangeSetsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListStudioEventsCommand}
   */
  listStudioEvents(
    args: ListStudioEventsCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<ListStudioEventsCommandOutput>;
  listStudioEvents(
    args: ListStudioEventsCommandInput,
    cb: (err: any, data?: ListStudioEventsCommandOutput) => void
  ): void;
  listStudioEvents(
    args: ListStudioEventsCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: ListStudioEventsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListStudioHistoryCommand}
   */
  listStudioHistory(
    args: ListStudioHistoryCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<ListStudioHistoryCommandOutput>;
  listStudioHistory(
    args: ListStudioHistoryCommandInput,
    cb: (err: any, data?: ListStudioHistoryCommandOutput) => void
  ): void;
  listStudioHistory(
    args: ListStudioHistoryCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: ListStudioHistoryCommandOutput) => void
  ): void;

  /**
   * @see {@link ListStudioQuestionsCommand}
   */
  listStudioQuestions(
    args: ListStudioQuestionsCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<ListStudioQuestionsCommandOutput>;
  listStudioQuestions(
    args: ListStudioQuestionsCommandInput,
    cb: (err: any, data?: ListStudioQuestionsCommandOutput) => void
  ): void;
  listStudioQuestions(
    args: ListStudioQuestionsCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: ListStudioQuestionsCommandOutput) => void
  ): void;

  /**
   * @see {@link OpenStudioDraftCommand}
   */
  openStudioDraft(
    args: OpenStudioDraftCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<OpenStudioDraftCommandOutput>;
  openStudioDraft(
    args: OpenStudioDraftCommandInput,
    cb: (err: any, data?: OpenStudioDraftCommandOutput) => void
  ): void;
  openStudioDraft(
    args: OpenStudioDraftCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: OpenStudioDraftCommandOutput) => void
  ): void;

  /**
   * @see {@link PreviewStudioChangeSetCommand}
   */
  previewStudioChangeSet(
    args: PreviewStudioChangeSetCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<PreviewStudioChangeSetCommandOutput>;
  previewStudioChangeSet(
    args: PreviewStudioChangeSetCommandInput,
    cb: (err: any, data?: PreviewStudioChangeSetCommandOutput) => void
  ): void;
  previewStudioChangeSet(
    args: PreviewStudioChangeSetCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: PreviewStudioChangeSetCommandOutput) => void
  ): void;

  /**
   * @see {@link PutStudioQuestionCommand}
   */
  putStudioQuestion(
    args: PutStudioQuestionCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<PutStudioQuestionCommandOutput>;
  putStudioQuestion(
    args: PutStudioQuestionCommandInput,
    cb: (err: any, data?: PutStudioQuestionCommandOutput) => void
  ): void;
  putStudioQuestion(
    args: PutStudioQuestionCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: PutStudioQuestionCommandOutput) => void
  ): void;

  /**
   * @see {@link RebaseStudioDraftCommand}
   */
  rebaseStudioDraft(
    args: RebaseStudioDraftCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<RebaseStudioDraftCommandOutput>;
  rebaseStudioDraft(
    args: RebaseStudioDraftCommandInput,
    cb: (err: any, data?: RebaseStudioDraftCommandOutput) => void
  ): void;
  rebaseStudioDraft(
    args: RebaseStudioDraftCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: RebaseStudioDraftCommandOutput) => void
  ): void;

  /**
   * @see {@link RedoStudioChangeCommand}
   */
  redoStudioChange(
    args: RedoStudioChangeCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<RedoStudioChangeCommandOutput>;
  redoStudioChange(
    args: RedoStudioChangeCommandInput,
    cb: (err: any, data?: RedoStudioChangeCommandOutput) => void
  ): void;
  redoStudioChange(
    args: RedoStudioChangeCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: RedoStudioChangeCommandOutput) => void
  ): void;

  /**
   * @see {@link RunStudioQueryCommand}
   */
  runStudioQuery(
    args: RunStudioQueryCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<RunStudioQueryCommandOutput>;
  runStudioQuery(
    args: RunStudioQueryCommandInput,
    cb: (err: any, data?: RunStudioQueryCommandOutput) => void
  ): void;
  runStudioQuery(
    args: RunStudioQueryCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: RunStudioQueryCommandOutput) => void
  ): void;

  /**
   * @see {@link SearchStudioTermsCommand}
   */
  searchStudioTerms(
    args: SearchStudioTermsCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<SearchStudioTermsCommandOutput>;
  searchStudioTerms(
    args: SearchStudioTermsCommandInput,
    cb: (err: any, data?: SearchStudioTermsCommandOutput) => void
  ): void;
  searchStudioTerms(
    args: SearchStudioTermsCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: SearchStudioTermsCommandOutput) => void
  ): void;

  /**
   * @see {@link SendStudioMessageCommand}
   */
  sendStudioMessage(
    args: SendStudioMessageCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<SendStudioMessageCommandOutput>;
  sendStudioMessage(
    args: SendStudioMessageCommandInput,
    cb: (err: any, data?: SendStudioMessageCommandOutput) => void
  ): void;
  sendStudioMessage(
    args: SendStudioMessageCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: SendStudioMessageCommandOutput) => void
  ): void;

  /**
   * @see {@link SuggestStudioQuestionsCommand}
   */
  suggestStudioQuestions(
    args: SuggestStudioQuestionsCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<SuggestStudioQuestionsCommandOutput>;
  suggestStudioQuestions(
    args: SuggestStudioQuestionsCommandInput,
    cb: (err: any, data?: SuggestStudioQuestionsCommandOutput) => void
  ): void;
  suggestStudioQuestions(
    args: SuggestStudioQuestionsCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: SuggestStudioQuestionsCommandOutput) => void
  ): void;

  /**
   * @see {@link UndoStudioChangeCommand}
   */
  undoStudioChange(
    args: UndoStudioChangeCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<UndoStudioChangeCommandOutput>;
  undoStudioChange(
    args: UndoStudioChangeCommandInput,
    cb: (err: any, data?: UndoStudioChangeCommandOutput) => void
  ): void;
  undoStudioChange(
    args: UndoStudioChangeCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: UndoStudioChangeCommandOutput) => void
  ): void;

  /**
   * @see {@link BulkDeleteMetricsCommand}
   */
  bulkDeleteMetrics(
    args: BulkDeleteMetricsCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<BulkDeleteMetricsCommandOutput>;
  bulkDeleteMetrics(
    args: BulkDeleteMetricsCommandInput,
    cb: (err: any, data?: BulkDeleteMetricsCommandOutput) => void
  ): void;
  bulkDeleteMetrics(
    args: BulkDeleteMetricsCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: BulkDeleteMetricsCommandOutput) => void
  ): void;

  /**
   * @see {@link CompileMetricsCommand}
   */
  compileMetrics(
    args: CompileMetricsCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<CompileMetricsCommandOutput>;
  compileMetrics(
    args: CompileMetricsCommandInput,
    cb: (err: any, data?: CompileMetricsCommandOutput) => void
  ): void;
  compileMetrics(
    args: CompileMetricsCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: CompileMetricsCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateMetricCommand}
   */
  createMetric(
    args: CreateMetricCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<CreateMetricCommandOutput>;
  createMetric(
    args: CreateMetricCommandInput,
    cb: (err: any, data?: CreateMetricCommandOutput) => void
  ): void;
  createMetric(
    args: CreateMetricCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: CreateMetricCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteMetricCommand}
   */
  deleteMetric(
    args: DeleteMetricCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<DeleteMetricCommandOutput>;
  deleteMetric(
    args: DeleteMetricCommandInput,
    cb: (err: any, data?: DeleteMetricCommandOutput) => void
  ): void;
  deleteMetric(
    args: DeleteMetricCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: DeleteMetricCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteSegmentCommand}
   */
  deleteSegment(
    args: DeleteSegmentCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<DeleteSegmentCommandOutput>;
  deleteSegment(
    args: DeleteSegmentCommandInput,
    cb: (err: any, data?: DeleteSegmentCommandOutput) => void
  ): void;
  deleteSegment(
    args: DeleteSegmentCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: DeleteSegmentCommandOutput) => void
  ): void;

  /**
   * @see {@link EvaluateMetricsCommand}
   */
  evaluateMetrics(
    args: EvaluateMetricsCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<EvaluateMetricsCommandOutput>;
  evaluateMetrics(
    args: EvaluateMetricsCommandInput,
    cb: (err: any, data?: EvaluateMetricsCommandOutput) => void
  ): void;
  evaluateMetrics(
    args: EvaluateMetricsCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: EvaluateMetricsCommandOutput) => void
  ): void;

  /**
   * @see {@link ExportMetricsCommand}
   */
  exportMetrics(
    args: ExportMetricsCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<ExportMetricsCommandOutput>;
  exportMetrics(
    args: ExportMetricsCommandInput,
    cb: (err: any, data?: ExportMetricsCommandOutput) => void
  ): void;
  exportMetrics(
    args: ExportMetricsCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: ExportMetricsCommandOutput) => void
  ): void;

  /**
   * @see {@link ExportOsiCommand}
   */
  exportOsi(
    args: ExportOsiCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<ExportOsiCommandOutput>;
  exportOsi(
    args: ExportOsiCommandInput,
    cb: (err: any, data?: ExportOsiCommandOutput) => void
  ): void;
  exportOsi(
    args: ExportOsiCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: ExportOsiCommandOutput) => void
  ): void;

  /**
   * @see {@link GetEvaluateCatalogCommand}
   */
  getEvaluateCatalog(
    args: GetEvaluateCatalogCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<GetEvaluateCatalogCommandOutput>;
  getEvaluateCatalog(
    args: GetEvaluateCatalogCommandInput,
    cb: (err: any, data?: GetEvaluateCatalogCommandOutput) => void
  ): void;
  getEvaluateCatalog(
    args: GetEvaluateCatalogCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: GetEvaluateCatalogCommandOutput) => void
  ): void;

  /**
   * @see {@link GetImportJobCommand}
   */
  getImportJob(
    args: GetImportJobCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<GetImportJobCommandOutput>;
  getImportJob(
    args: GetImportJobCommandInput,
    cb: (err: any, data?: GetImportJobCommandOutput) => void
  ): void;
  getImportJob(
    args: GetImportJobCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: GetImportJobCommandOutput) => void
  ): void;

  /**
   * @see {@link GetMetricCommand}
   */
  getMetric(
    args: GetMetricCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<GetMetricCommandOutput>;
  getMetric(
    args: GetMetricCommandInput,
    cb: (err: any, data?: GetMetricCommandOutput) => void
  ): void;
  getMetric(
    args: GetMetricCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: GetMetricCommandOutput) => void
  ): void;

  /**
   * @see {@link GetOsiUploadUrlCommand}
   */
  getOsiUploadUrl(
    args: GetOsiUploadUrlCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<GetOsiUploadUrlCommandOutput>;
  getOsiUploadUrl(
    args: GetOsiUploadUrlCommandInput,
    cb: (err: any, data?: GetOsiUploadUrlCommandOutput) => void
  ): void;
  getOsiUploadUrl(
    args: GetOsiUploadUrlCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: GetOsiUploadUrlCommandOutput) => void
  ): void;

  /**
   * @see {@link GetSegmentCommand}
   */
  getSegment(
    args: GetSegmentCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<GetSegmentCommandOutput>;
  getSegment(
    args: GetSegmentCommandInput,
    cb: (err: any, data?: GetSegmentCommandOutput) => void
  ): void;
  getSegment(
    args: GetSegmentCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: GetSegmentCommandOutput) => void
  ): void;

  /**
   * @see {@link ImportMetricsCommand}
   */
  importMetrics(
    args: ImportMetricsCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<ImportMetricsCommandOutput>;
  importMetrics(
    args: ImportMetricsCommandInput,
    cb: (err: any, data?: ImportMetricsCommandOutput) => void
  ): void;
  importMetrics(
    args: ImportMetricsCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: ImportMetricsCommandOutput) => void
  ): void;

  /**
   * @see {@link ImportOsiCommand}
   */
  importOsi(
    args: ImportOsiCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<ImportOsiCommandOutput>;
  importOsi(
    args: ImportOsiCommandInput,
    cb: (err: any, data?: ImportOsiCommandOutput) => void
  ): void;
  importOsi(
    args: ImportOsiCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: ImportOsiCommandOutput) => void
  ): void;

  /**
   * @see {@link ListMetricsCommand}
   */
  listMetrics(
    args: ListMetricsCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<ListMetricsCommandOutput>;
  listMetrics(
    args: ListMetricsCommandInput,
    cb: (err: any, data?: ListMetricsCommandOutput) => void
  ): void;
  listMetrics(
    args: ListMetricsCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: ListMetricsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListSegmentsCommand}
   */
  listSegments(
    args: ListSegmentsCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<ListSegmentsCommandOutput>;
  listSegments(
    args: ListSegmentsCommandInput,
    cb: (err: any, data?: ListSegmentsCommandOutput) => void
  ): void;
  listSegments(
    args: ListSegmentsCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: ListSegmentsCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateMetricCommand}
   */
  updateMetric(
    args: UpdateMetricCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<UpdateMetricCommandOutput>;
  updateMetric(
    args: UpdateMetricCommandInput,
    cb: (err: any, data?: UpdateMetricCommandOutput) => void
  ): void;
  updateMetric(
    args: UpdateMetricCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: UpdateMetricCommandOutput) => void
  ): void;

  /**
   * @see {@link ValidateMetricCommand}
   */
  validateMetric(
    args: ValidateMetricCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<ValidateMetricCommandOutput>;
  validateMetric(
    args: ValidateMetricCommandInput,
    cb: (err: any, data?: ValidateMetricCommandOutput) => void
  ): void;
  validateMetric(
    args: ValidateMetricCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: ValidateMetricCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateNamespaceCommand}
   */
  createNamespace(
    args: CreateNamespaceCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<CreateNamespaceCommandOutput>;
  createNamespace(
    args: CreateNamespaceCommandInput,
    cb: (err: any, data?: CreateNamespaceCommandOutput) => void
  ): void;
  createNamespace(
    args: CreateNamespaceCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: CreateNamespaceCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteNamespaceCommand}
   */
  deleteNamespace(
    args: DeleteNamespaceCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<DeleteNamespaceCommandOutput>;
  deleteNamespace(
    args: DeleteNamespaceCommandInput,
    cb: (err: any, data?: DeleteNamespaceCommandOutput) => void
  ): void;
  deleteNamespace(
    args: DeleteNamespaceCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: DeleteNamespaceCommandOutput) => void
  ): void;

  /**
   * @see {@link GetNamespaceCommand}
   */
  getNamespace(
    args: GetNamespaceCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<GetNamespaceCommandOutput>;
  getNamespace(
    args: GetNamespaceCommandInput,
    cb: (err: any, data?: GetNamespaceCommandOutput) => void
  ): void;
  getNamespace(
    args: GetNamespaceCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: GetNamespaceCommandOutput) => void
  ): void;

  /**
   * @see {@link ListNamespacesCommand}
   */
  listNamespaces(): Promise<ListNamespacesCommandOutput>;
  listNamespaces(
    args: ListNamespacesCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<ListNamespacesCommandOutput>;
  listNamespaces(
    args: ListNamespacesCommandInput,
    cb: (err: any, data?: ListNamespacesCommandOutput) => void
  ): void;
  listNamespaces(
    args: ListNamespacesCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: ListNamespacesCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateNamespaceCommand}
   */
  updateNamespace(
    args: UpdateNamespaceCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<UpdateNamespaceCommandOutput>;
  updateNamespace(
    args: UpdateNamespaceCommandInput,
    cb: (err: any, data?: UpdateNamespaceCommandOutput) => void
  ): void;
  updateNamespace(
    args: UpdateNamespaceCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: UpdateNamespaceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateNamespaceStatusCommand}
   */
  updateNamespaceStatus(
    args: UpdateNamespaceStatusCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<UpdateNamespaceStatusCommandOutput>;
  updateNamespaceStatus(
    args: UpdateNamespaceStatusCommandInput,
    cb: (err: any, data?: UpdateNamespaceStatusCommandOutput) => void
  ): void;
  updateNamespaceStatus(
    args: UpdateNamespaceStatusCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: UpdateNamespaceStatusCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteOntologyCommand}
   */
  deleteOntology(
    args: DeleteOntologyCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<DeleteOntologyCommandOutput>;
  deleteOntology(
    args: DeleteOntologyCommandInput,
    cb: (err: any, data?: DeleteOntologyCommandOutput) => void
  ): void;
  deleteOntology(
    args: DeleteOntologyCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: DeleteOntologyCommandOutput) => void
  ): void;

  /**
   * @see {@link DeployOntologyVersionCommand}
   */
  deployOntologyVersion(
    args: DeployOntologyVersionCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<DeployOntologyVersionCommandOutput>;
  deployOntologyVersion(
    args: DeployOntologyVersionCommandInput,
    cb: (err: any, data?: DeployOntologyVersionCommandOutput) => void
  ): void;
  deployOntologyVersion(
    args: DeployOntologyVersionCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: DeployOntologyVersionCommandOutput) => void
  ): void;

  /**
   * @see {@link DownloadOntologyCommand}
   */
  downloadOntology(
    args: DownloadOntologyCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<DownloadOntologyCommandOutput>;
  downloadOntology(
    args: DownloadOntologyCommandInput,
    cb: (err: any, data?: DownloadOntologyCommandOutput) => void
  ): void;
  downloadOntology(
    args: DownloadOntologyCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: DownloadOntologyCommandOutput) => void
  ): void;

  /**
   * @see {@link FetchOntologyCommand}
   */
  fetchOntology(
    args: FetchOntologyCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<FetchOntologyCommandOutput>;
  fetchOntology(
    args: FetchOntologyCommandInput,
    cb: (err: any, data?: FetchOntologyCommandOutput) => void
  ): void;
  fetchOntology(
    args: FetchOntologyCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: FetchOntologyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetGraphClassCommand}
   */
  getGraphClass(
    args: GetGraphClassCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<GetGraphClassCommandOutput>;
  getGraphClass(
    args: GetGraphClassCommandInput,
    cb: (err: any, data?: GetGraphClassCommandOutput) => void
  ): void;
  getGraphClass(
    args: GetGraphClassCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: GetGraphClassCommandOutput) => void
  ): void;

  /**
   * @see {@link GetGraphDatatypePropertyCommand}
   */
  getGraphDatatypeProperty(
    args: GetGraphDatatypePropertyCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<GetGraphDatatypePropertyCommandOutput>;
  getGraphDatatypeProperty(
    args: GetGraphDatatypePropertyCommandInput,
    cb: (err: any, data?: GetGraphDatatypePropertyCommandOutput) => void
  ): void;
  getGraphDatatypeProperty(
    args: GetGraphDatatypePropertyCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: GetGraphDatatypePropertyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetGraphObjectPropertyCommand}
   */
  getGraphObjectProperty(
    args: GetGraphObjectPropertyCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<GetGraphObjectPropertyCommandOutput>;
  getGraphObjectProperty(
    args: GetGraphObjectPropertyCommandInput,
    cb: (err: any, data?: GetGraphObjectPropertyCommandOutput) => void
  ): void;
  getGraphObjectProperty(
    args: GetGraphObjectPropertyCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: GetGraphObjectPropertyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetIngestStatusCommand}
   */
  getIngestStatus(
    args: GetIngestStatusCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<GetIngestStatusCommandOutput>;
  getIngestStatus(
    args: GetIngestStatusCommandInput,
    cb: (err: any, data?: GetIngestStatusCommandOutput) => void
  ): void;
  getIngestStatus(
    args: GetIngestStatusCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: GetIngestStatusCommandOutput) => void
  ): void;

  /**
   * @see {@link GetOntologyCommand}
   */
  getOntology(
    args: GetOntologyCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<GetOntologyCommandOutput>;
  getOntology(
    args: GetOntologyCommandInput,
    cb: (err: any, data?: GetOntologyCommandOutput) => void
  ): void;
  getOntology(
    args: GetOntologyCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: GetOntologyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetOntologyDeploymentCommand}
   */
  getOntologyDeployment(
    args: GetOntologyDeploymentCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<GetOntologyDeploymentCommandOutput>;
  getOntologyDeployment(
    args: GetOntologyDeploymentCommandInput,
    cb: (err: any, data?: GetOntologyDeploymentCommandOutput) => void
  ): void;
  getOntologyDeployment(
    args: GetOntologyDeploymentCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: GetOntologyDeploymentCommandOutput) => void
  ): void;

  /**
   * @see {@link GetOntologyOverviewCommand}
   */
  getOntologyOverview(
    args: GetOntologyOverviewCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<GetOntologyOverviewCommandOutput>;
  getOntologyOverview(
    args: GetOntologyOverviewCommandInput,
    cb: (err: any, data?: GetOntologyOverviewCommandOutput) => void
  ): void;
  getOntologyOverview(
    args: GetOntologyOverviewCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: GetOntologyOverviewCommandOutput) => void
  ): void;

  /**
   * @see {@link GetOntologyUploadUrlCommand}
   */
  getOntologyUploadUrl(
    args: GetOntologyUploadUrlCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<GetOntologyUploadUrlCommandOutput>;
  getOntologyUploadUrl(
    args: GetOntologyUploadUrlCommandInput,
    cb: (err: any, data?: GetOntologyUploadUrlCommandOutput) => void
  ): void;
  getOntologyUploadUrl(
    args: GetOntologyUploadUrlCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: GetOntologyUploadUrlCommandOutput) => void
  ): void;

  /**
   * @see {@link GetOntologyVersionCommand}
   */
  getOntologyVersion(
    args: GetOntologyVersionCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<GetOntologyVersionCommandOutput>;
  getOntologyVersion(
    args: GetOntologyVersionCommandInput,
    cb: (err: any, data?: GetOntologyVersionCommandOutput) => void
  ): void;
  getOntologyVersion(
    args: GetOntologyVersionCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: GetOntologyVersionCommandOutput) => void
  ): void;

  /**
   * @see {@link GraphSearchCommand}
   */
  graphSearch(
    args: GraphSearchCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<GraphSearchCommandOutput>;
  graphSearch(
    args: GraphSearchCommandInput,
    cb: (err: any, data?: GraphSearchCommandOutput) => void
  ): void;
  graphSearch(
    args: GraphSearchCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: GraphSearchCommandOutput) => void
  ): void;

  /**
   * @see {@link IngestOntologyFromS3Command}
   */
  ingestOntologyFromS3(
    args: IngestOntologyFromS3CommandInput,
    options?: __HttpHandlerOptions
  ): Promise<IngestOntologyFromS3CommandOutput>;
  ingestOntologyFromS3(
    args: IngestOntologyFromS3CommandInput,
    cb: (err: any, data?: IngestOntologyFromS3CommandOutput) => void
  ): void;
  ingestOntologyFromS3(
    args: IngestOntologyFromS3CommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: IngestOntologyFromS3CommandOutput) => void
  ): void;

  /**
   * @see {@link ListOntologiesCommand}
   */
  listOntologies(
    args: ListOntologiesCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<ListOntologiesCommandOutput>;
  listOntologies(
    args: ListOntologiesCommandInput,
    cb: (err: any, data?: ListOntologiesCommandOutput) => void
  ): void;
  listOntologies(
    args: ListOntologiesCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: ListOntologiesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListOntologyVersionsCommand}
   */
  listOntologyVersions(
    args: ListOntologyVersionsCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<ListOntologyVersionsCommandOutput>;
  listOntologyVersions(
    args: ListOntologyVersionsCommandInput,
    cb: (err: any, data?: ListOntologyVersionsCommandOutput) => void
  ): void;
  listOntologyVersions(
    args: ListOntologyVersionsCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: ListOntologyVersionsCommandOutput) => void
  ): void;

  /**
   * @see {@link UploadOntologyCommand}
   */
  uploadOntology(
    args: UploadOntologyCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<UploadOntologyCommandOutput>;
  uploadOntology(
    args: UploadOntologyCommandInput,
    cb: (err: any, data?: UploadOntologyCommandOutput) => void
  ): void;
  uploadOntology(
    args: UploadOntologyCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: UploadOntologyCommandOutput) => void
  ): void;

  /**
   * @see {@link AcceptProposalCommand}
   */
  acceptProposal(
    args: AcceptProposalCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<AcceptProposalCommandOutput>;
  acceptProposal(
    args: AcceptProposalCommandInput,
    cb: (err: any, data?: AcceptProposalCommandOutput) => void
  ): void;
  acceptProposal(
    args: AcceptProposalCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: AcceptProposalCommandOutput) => void
  ): void;

  /**
   * @see {@link CancelProposalCommand}
   */
  cancelProposal(
    args: CancelProposalCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<CancelProposalCommandOutput>;
  cancelProposal(
    args: CancelProposalCommandInput,
    cb: (err: any, data?: CancelProposalCommandOutput) => void
  ): void;
  cancelProposal(
    args: CancelProposalCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: CancelProposalCommandOutput) => void
  ): void;

  /**
   * @see {@link CompileConstraintsCommand}
   */
  compileConstraints(
    args: CompileConstraintsCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<CompileConstraintsCommandOutput>;
  compileConstraints(
    args: CompileConstraintsCommandInput,
    cb: (err: any, data?: CompileConstraintsCommandOutput) => void
  ): void;
  compileConstraints(
    args: CompileConstraintsCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: CompileConstraintsCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateRuleCommand}
   */
  createRule(
    args: CreateRuleCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<CreateRuleCommandOutput>;
  createRule(
    args: CreateRuleCommandInput,
    cb: (err: any, data?: CreateRuleCommandOutput) => void
  ): void;
  createRule(
    args: CreateRuleCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: CreateRuleCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteRuleCommand}
   */
  deleteRule(
    args: DeleteRuleCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<DeleteRuleCommandOutput>;
  deleteRule(
    args: DeleteRuleCommandInput,
    cb: (err: any, data?: DeleteRuleCommandOutput) => void
  ): void;
  deleteRule(
    args: DeleteRuleCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: DeleteRuleCommandOutput) => void
  ): void;

  /**
   * @see {@link DraftRuleCommand}
   */
  draftRule(
    args: DraftRuleCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<DraftRuleCommandOutput>;
  draftRule(
    args: DraftRuleCommandInput,
    cb: (err: any, data?: DraftRuleCommandOutput) => void
  ): void;
  draftRule(
    args: DraftRuleCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: DraftRuleCommandOutput) => void
  ): void;

  /**
   * @see {@link DryRunRulesCommand}
   */
  dryRunRules(
    args: DryRunRulesCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<DryRunRulesCommandOutput>;
  dryRunRules(
    args: DryRunRulesCommandInput,
    cb: (err: any, data?: DryRunRulesCommandOutput) => void
  ): void;
  dryRunRules(
    args: DryRunRulesCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: DryRunRulesCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDryRunRulesJobCommand}
   */
  getDryRunRulesJob(
    args: GetDryRunRulesJobCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<GetDryRunRulesJobCommandOutput>;
  getDryRunRulesJob(
    args: GetDryRunRulesJobCommandInput,
    cb: (err: any, data?: GetDryRunRulesJobCommandOutput) => void
  ): void;
  getDryRunRulesJob(
    args: GetDryRunRulesJobCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: GetDryRunRulesJobCommandOutput) => void
  ): void;

  /**
   * @see {@link GetInductionJobCommand}
   */
  getInductionJob(
    args: GetInductionJobCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<GetInductionJobCommandOutput>;
  getInductionJob(
    args: GetInductionJobCommandInput,
    cb: (err: any, data?: GetInductionJobCommandOutput) => void
  ): void;
  getInductionJob(
    args: GetInductionJobCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: GetInductionJobCommandOutput) => void
  ): void;

  /**
   * @see {@link GetInferConstraintsJobCommand}
   */
  getInferConstraintsJob(
    args: GetInferConstraintsJobCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<GetInferConstraintsJobCommandOutput>;
  getInferConstraintsJob(
    args: GetInferConstraintsJobCommandInput,
    cb: (err: any, data?: GetInferConstraintsJobCommandOutput) => void
  ): void;
  getInferConstraintsJob(
    args: GetInferConstraintsJobCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: GetInferConstraintsJobCommandOutput) => void
  ): void;

  /**
   * @see {@link GetInferRulesJobCommand}
   */
  getInferRulesJob(
    args: GetInferRulesJobCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<GetInferRulesJobCommandOutput>;
  getInferRulesJob(
    args: GetInferRulesJobCommandInput,
    cb: (err: any, data?: GetInferRulesJobCommandOutput) => void
  ): void;
  getInferRulesJob(
    args: GetInferRulesJobCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: GetInferRulesJobCommandOutput) => void
  ): void;

  /**
   * @see {@link GetProposalCommand}
   */
  getProposal(
    args: GetProposalCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<GetProposalCommandOutput>;
  getProposal(
    args: GetProposalCommandInput,
    cb: (err: any, data?: GetProposalCommandOutput) => void
  ): void;
  getProposal(
    args: GetProposalCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: GetProposalCommandOutput) => void
  ): void;

  /**
   * @see {@link GetProposalUploadUrlsCommand}
   */
  getProposalUploadUrls(
    args: GetProposalUploadUrlsCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<GetProposalUploadUrlsCommandOutput>;
  getProposalUploadUrls(
    args: GetProposalUploadUrlsCommandInput,
    cb: (err: any, data?: GetProposalUploadUrlsCommandOutput) => void
  ): void;
  getProposalUploadUrls(
    args: GetProposalUploadUrlsCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: GetProposalUploadUrlsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetProposalValidationJobCommand}
   */
  getProposalValidationJob(
    args: GetProposalValidationJobCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<GetProposalValidationJobCommandOutput>;
  getProposalValidationJob(
    args: GetProposalValidationJobCommandInput,
    cb: (err: any, data?: GetProposalValidationJobCommandOutput) => void
  ): void;
  getProposalValidationJob(
    args: GetProposalValidationJobCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: GetProposalValidationJobCommandOutput) => void
  ): void;

  /**
   * @see {@link GetRuleCommand}
   */
  getRule(
    args: GetRuleCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<GetRuleCommandOutput>;
  getRule(
    args: GetRuleCommandInput,
    cb: (err: any, data?: GetRuleCommandOutput) => void
  ): void;
  getRule(
    args: GetRuleCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: GetRuleCommandOutput) => void
  ): void;

  /**
   * @see {@link GetRuleImportJobCommand}
   */
  getRuleImportJob(
    args: GetRuleImportJobCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<GetRuleImportJobCommandOutput>;
  getRuleImportJob(
    args: GetRuleImportJobCommandInput,
    cb: (err: any, data?: GetRuleImportJobCommandOutput) => void
  ): void;
  getRuleImportJob(
    args: GetRuleImportJobCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: GetRuleImportJobCommandOutput) => void
  ): void;

  /**
   * @see {@link GetRuleTurtleCommand}
   */
  getRuleTurtle(
    args: GetRuleTurtleCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<GetRuleTurtleCommandOutput>;
  getRuleTurtle(
    args: GetRuleTurtleCommandInput,
    cb: (err: any, data?: GetRuleTurtleCommandOutput) => void
  ): void;
  getRuleTurtle(
    args: GetRuleTurtleCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: GetRuleTurtleCommandOutput) => void
  ): void;

  /**
   * @see {@link GetRuleUploadUrlCommand}
   */
  getRuleUploadUrl(
    args: GetRuleUploadUrlCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<GetRuleUploadUrlCommandOutput>;
  getRuleUploadUrl(
    args: GetRuleUploadUrlCommandInput,
    cb: (err: any, data?: GetRuleUploadUrlCommandOutput) => void
  ): void;
  getRuleUploadUrl(
    args: GetRuleUploadUrlCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: GetRuleUploadUrlCommandOutput) => void
  ): void;

  /**
   * @see {@link ImportRulesCommand}
   */
  importRules(
    args: ImportRulesCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<ImportRulesCommandOutput>;
  importRules(
    args: ImportRulesCommandInput,
    cb: (err: any, data?: ImportRulesCommandOutput) => void
  ): void;
  importRules(
    args: ImportRulesCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: ImportRulesCommandOutput) => void
  ): void;

  /**
   * @see {@link InferConstraintsCommand}
   */
  inferConstraints(
    args: InferConstraintsCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<InferConstraintsCommandOutput>;
  inferConstraints(
    args: InferConstraintsCommandInput,
    cb: (err: any, data?: InferConstraintsCommandOutput) => void
  ): void;
  inferConstraints(
    args: InferConstraintsCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: InferConstraintsCommandOutput) => void
  ): void;

  /**
   * @see {@link InferRulesCommand}
   */
  inferRules(
    args: InferRulesCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<InferRulesCommandOutput>;
  inferRules(
    args: InferRulesCommandInput,
    cb: (err: any, data?: InferRulesCommandOutput) => void
  ): void;
  inferRules(
    args: InferRulesCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: InferRulesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListFoundationalOntologiesCommand}
   */
  listFoundationalOntologies(
    args: ListFoundationalOntologiesCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<ListFoundationalOntologiesCommandOutput>;
  listFoundationalOntologies(
    args: ListFoundationalOntologiesCommandInput,
    cb: (err: any, data?: ListFoundationalOntologiesCommandOutput) => void
  ): void;
  listFoundationalOntologies(
    args: ListFoundationalOntologiesCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: ListFoundationalOntologiesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListInducedDatasourcesCommand}
   */
  listInducedDatasources(
    args: ListInducedDatasourcesCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<ListInducedDatasourcesCommandOutput>;
  listInducedDatasources(
    args: ListInducedDatasourcesCommandInput,
    cb: (err: any, data?: ListInducedDatasourcesCommandOutput) => void
  ): void;
  listInducedDatasources(
    args: ListInducedDatasourcesCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: ListInducedDatasourcesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListInductionJobsCommand}
   */
  listInductionJobs(
    args: ListInductionJobsCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<ListInductionJobsCommandOutput>;
  listInductionJobs(
    args: ListInductionJobsCommandInput,
    cb: (err: any, data?: ListInductionJobsCommandOutput) => void
  ): void;
  listInductionJobs(
    args: ListInductionJobsCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: ListInductionJobsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListProposalsCommand}
   */
  listProposals(
    args: ListProposalsCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<ListProposalsCommandOutput>;
  listProposals(
    args: ListProposalsCommandInput,
    cb: (err: any, data?: ListProposalsCommandOutput) => void
  ): void;
  listProposals(
    args: ListProposalsCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: ListProposalsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListRulesCommand}
   */
  listRules(
    args: ListRulesCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<ListRulesCommandOutput>;
  listRules(
    args: ListRulesCommandInput,
    cb: (err: any, data?: ListRulesCommandOutput) => void
  ): void;
  listRules(
    args: ListRulesCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: ListRulesCommandOutput) => void
  ): void;

  /**
   * @see {@link LoadFoundationalOntologyCommand}
   */
  loadFoundationalOntology(
    args: LoadFoundationalOntologyCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<LoadFoundationalOntologyCommandOutput>;
  loadFoundationalOntology(
    args: LoadFoundationalOntologyCommandInput,
    cb: (err: any, data?: LoadFoundationalOntologyCommandOutput) => void
  ): void;
  loadFoundationalOntology(
    args: LoadFoundationalOntologyCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: LoadFoundationalOntologyCommandOutput) => void
  ): void;

  /**
   * @see {@link PublishRulesCommand}
   */
  publishRules(
    args: PublishRulesCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<PublishRulesCommandOutput>;
  publishRules(
    args: PublishRulesCommandInput,
    cb: (err: any, data?: PublishRulesCommandOutput) => void
  ): void;
  publishRules(
    args: PublishRulesCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: PublishRulesCommandOutput) => void
  ): void;

  /**
   * @see {@link RejectProposalsCommand}
   */
  rejectProposals(
    args: RejectProposalsCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<RejectProposalsCommandOutput>;
  rejectProposals(
    args: RejectProposalsCommandInput,
    cb: (err: any, data?: RejectProposalsCommandOutput) => void
  ): void;
  rejectProposals(
    args: RejectProposalsCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: RejectProposalsCommandOutput) => void
  ): void;

  /**
   * @see {@link RepairProposalDatatypesCommand}
   */
  repairProposalDatatypes(
    args: RepairProposalDatatypesCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<RepairProposalDatatypesCommandOutput>;
  repairProposalDatatypes(
    args: RepairProposalDatatypesCommandInput,
    cb: (err: any, data?: RepairProposalDatatypesCommandOutput) => void
  ): void;
  repairProposalDatatypes(
    args: RepairProposalDatatypesCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: RepairProposalDatatypesCommandOutput) => void
  ): void;

  /**
   * @see {@link StartInductionCommand}
   */
  startInduction(
    args: StartInductionCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<StartInductionCommandOutput>;
  startInduction(
    args: StartInductionCommandInput,
    cb: (err: any, data?: StartInductionCommandOutput) => void
  ): void;
  startInduction(
    args: StartInductionCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: StartInductionCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateProposalCommand}
   */
  updateProposal(
    args: UpdateProposalCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<UpdateProposalCommandOutput>;
  updateProposal(
    args: UpdateProposalCommandInput,
    cb: (err: any, data?: UpdateProposalCommandOutput) => void
  ): void;
  updateProposal(
    args: UpdateProposalCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: UpdateProposalCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateRuleCommand}
   */
  updateRule(
    args: UpdateRuleCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<UpdateRuleCommandOutput>;
  updateRule(
    args: UpdateRuleCommandInput,
    cb: (err: any, data?: UpdateRuleCommandOutput) => void
  ): void;
  updateRule(
    args: UpdateRuleCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: UpdateRuleCommandOutput) => void
  ): void;

  /**
   * @see {@link ValidateProposalCommand}
   */
  validateProposal(
    args: ValidateProposalCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<ValidateProposalCommandOutput>;
  validateProposal(
    args: ValidateProposalCommandInput,
    cb: (err: any, data?: ValidateProposalCommandOutput) => void
  ): void;
  validateProposal(
    args: ValidateProposalCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: ValidateProposalCommandOutput) => void
  ): void;

  /**
   * @see {@link GetNamespaceRoleCommand}
   */
  getNamespaceRole(
    args: GetNamespaceRoleCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<GetNamespaceRoleCommandOutput>;
  getNamespaceRole(
    args: GetNamespaceRoleCommandInput,
    cb: (err: any, data?: GetNamespaceRoleCommandOutput) => void
  ): void;
  getNamespaceRole(
    args: GetNamespaceRoleCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: GetNamespaceRoleCommandOutput) => void
  ): void;

  /**
   * @see {@link ListNamespaceRolesCommand}
   */
  listNamespaceRoles(
    args: ListNamespaceRolesCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<ListNamespaceRolesCommandOutput>;
  listNamespaceRoles(
    args: ListNamespaceRolesCommandInput,
    cb: (err: any, data?: ListNamespaceRolesCommandOutput) => void
  ): void;
  listNamespaceRoles(
    args: ListNamespaceRolesCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: ListNamespaceRolesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPlatformRolesCommand}
   */
  listPlatformRoles(): Promise<ListPlatformRolesCommandOutput>;
  listPlatformRoles(
    args: ListPlatformRolesCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<ListPlatformRolesCommandOutput>;
  listPlatformRoles(
    args: ListPlatformRolesCommandInput,
    cb: (err: any, data?: ListPlatformRolesCommandOutput) => void
  ): void;
  listPlatformRoles(
    args: ListPlatformRolesCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: ListPlatformRolesCommandOutput) => void
  ): void;

  /**
   * @see {@link ApproveSourceCommand}
   */
  approveSource(
    args: ApproveSourceCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<ApproveSourceCommandOutput>;
  approveSource(
    args: ApproveSourceCommandInput,
    cb: (err: any, data?: ApproveSourceCommandOutput) => void
  ): void;
  approveSource(
    args: ApproveSourceCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: ApproveSourceCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateSourceCommand}
   */
  createSource(
    args: CreateSourceCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<CreateSourceCommandOutput>;
  createSource(
    args: CreateSourceCommandInput,
    cb: (err: any, data?: CreateSourceCommandOutput) => void
  ): void;
  createSource(
    args: CreateSourceCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: CreateSourceCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteSourceCommand}
   */
  deleteSource(
    args: DeleteSourceCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<DeleteSourceCommandOutput>;
  deleteSource(
    args: DeleteSourceCommandInput,
    cb: (err: any, data?: DeleteSourceCommandOutput) => void
  ): void;
  deleteSource(
    args: DeleteSourceCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: DeleteSourceCommandOutput) => void
  ): void;

  /**
   * @see {@link GetSourceCommand}
   */
  getSource(
    args: GetSourceCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<GetSourceCommandOutput>;
  getSource(
    args: GetSourceCommandInput,
    cb: (err: any, data?: GetSourceCommandOutput) => void
  ): void;
  getSource(
    args: GetSourceCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: GetSourceCommandOutput) => void
  ): void;

  /**
   * @see {@link GetSourceScanJobCommand}
   */
  getSourceScanJob(
    args: GetSourceScanJobCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<GetSourceScanJobCommandOutput>;
  getSourceScanJob(
    args: GetSourceScanJobCommandInput,
    cb: (err: any, data?: GetSourceScanJobCommandOutput) => void
  ): void;
  getSourceScanJob(
    args: GetSourceScanJobCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: GetSourceScanJobCommandOutput) => void
  ): void;

  /**
   * @see {@link GetSourceTableCommand}
   */
  getSourceTable(
    args: GetSourceTableCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<GetSourceTableCommandOutput>;
  getSourceTable(
    args: GetSourceTableCommandInput,
    cb: (err: any, data?: GetSourceTableCommandOutput) => void
  ): void;
  getSourceTable(
    args: GetSourceTableCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: GetSourceTableCommandOutput) => void
  ): void;

  /**
   * @see {@link GetSourceUploadUrlsCommand}
   */
  getSourceUploadUrls(
    args: GetSourceUploadUrlsCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<GetSourceUploadUrlsCommandOutput>;
  getSourceUploadUrls(
    args: GetSourceUploadUrlsCommandInput,
    cb: (err: any, data?: GetSourceUploadUrlsCommandOutput) => void
  ): void;
  getSourceUploadUrls(
    args: GetSourceUploadUrlsCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: GetSourceUploadUrlsCommandOutput) => void
  ): void;

  /**
   * @see {@link KeepRescanRemovalCommand}
   */
  keepRescanRemoval(
    args: KeepRescanRemovalCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<KeepRescanRemovalCommandOutput>;
  keepRescanRemoval(
    args: KeepRescanRemovalCommandInput,
    cb: (err: any, data?: KeepRescanRemovalCommandOutput) => void
  ): void;
  keepRescanRemoval(
    args: KeepRescanRemovalCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: KeepRescanRemovalCommandOutput) => void
  ): void;

  /**
   * @see {@link ListSourcesCommand}
   */
  listSources(
    args: ListSourcesCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<ListSourcesCommandOutput>;
  listSources(
    args: ListSourcesCommandInput,
    cb: (err: any, data?: ListSourcesCommandOutput) => void
  ): void;
  listSources(
    args: ListSourcesCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: ListSourcesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListSourceScanJobsCommand}
   */
  listSourceScanJobs(
    args: ListSourceScanJobsCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<ListSourceScanJobsCommandOutput>;
  listSourceScanJobs(
    args: ListSourceScanJobsCommandInput,
    cb: (err: any, data?: ListSourceScanJobsCommandOutput) => void
  ): void;
  listSourceScanJobs(
    args: ListSourceScanJobsCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: ListSourceScanJobsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListSourceTablesCommand}
   */
  listSourceTables(
    args: ListSourceTablesCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<ListSourceTablesCommandOutput>;
  listSourceTables(
    args: ListSourceTablesCommandInput,
    cb: (err: any, data?: ListSourceTablesCommandOutput) => void
  ): void;
  listSourceTables(
    args: ListSourceTablesCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: ListSourceTablesCommandOutput) => void
  ): void;

  /**
   * @see {@link PutSourceEventRescanCommand}
   */
  putSourceEventRescan(
    args: PutSourceEventRescanCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<PutSourceEventRescanCommandOutput>;
  putSourceEventRescan(
    args: PutSourceEventRescanCommandInput,
    cb: (err: any, data?: PutSourceEventRescanCommandOutput) => void
  ): void;
  putSourceEventRescan(
    args: PutSourceEventRescanCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: PutSourceEventRescanCommandOutput) => void
  ): void;

  /**
   * @see {@link PutSourceRescanScheduleCommand}
   */
  putSourceRescanSchedule(
    args: PutSourceRescanScheduleCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<PutSourceRescanScheduleCommandOutput>;
  putSourceRescanSchedule(
    args: PutSourceRescanScheduleCommandInput,
    cb: (err: any, data?: PutSourceRescanScheduleCommandOutput) => void
  ): void;
  putSourceRescanSchedule(
    args: PutSourceRescanScheduleCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: PutSourceRescanScheduleCommandOutput) => void
  ): void;

  /**
   * @see {@link RejectSourceCommand}
   */
  rejectSource(
    args: RejectSourceCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<RejectSourceCommandOutput>;
  rejectSource(
    args: RejectSourceCommandInput,
    cb: (err: any, data?: RejectSourceCommandOutput) => void
  ): void;
  rejectSource(
    args: RejectSourceCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: RejectSourceCommandOutput) => void
  ): void;

  /**
   * @see {@link RescanSourceCommand}
   */
  rescanSource(
    args: RescanSourceCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<RescanSourceCommandOutput>;
  rescanSource(
    args: RescanSourceCommandInput,
    cb: (err: any, data?: RescanSourceCommandOutput) => void
  ): void;
  rescanSource(
    args: RescanSourceCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: RescanSourceCommandOutput) => void
  ): void;

  /**
   * @see {@link ReviewSourceColumnCommand}
   */
  reviewSourceColumn(
    args: ReviewSourceColumnCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<ReviewSourceColumnCommandOutput>;
  reviewSourceColumn(
    args: ReviewSourceColumnCommandInput,
    cb: (err: any, data?: ReviewSourceColumnCommandOutput) => void
  ): void;
  reviewSourceColumn(
    args: ReviewSourceColumnCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: ReviewSourceColumnCommandOutput) => void
  ): void;

  /**
   * @see {@link ReviewSourceTableCommand}
   */
  reviewSourceTable(
    args: ReviewSourceTableCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<ReviewSourceTableCommandOutput>;
  reviewSourceTable(
    args: ReviewSourceTableCommandInput,
    cb: (err: any, data?: ReviewSourceTableCommandOutput) => void
  ): void;
  reviewSourceTable(
    args: ReviewSourceTableCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: ReviewSourceTableCommandOutput) => void
  ): void;

  /**
   * @see {@link StopSourceIngestionCommand}
   */
  stopSourceIngestion(
    args: StopSourceIngestionCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<StopSourceIngestionCommandOutput>;
  stopSourceIngestion(
    args: StopSourceIngestionCommandInput,
    cb: (err: any, data?: StopSourceIngestionCommandOutput) => void
  ): void;
  stopSourceIngestion(
    args: StopSourceIngestionCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: StopSourceIngestionCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateSourceColumnMetadataCommand}
   */
  updateSourceColumnMetadata(
    args: UpdateSourceColumnMetadataCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<UpdateSourceColumnMetadataCommandOutput>;
  updateSourceColumnMetadata(
    args: UpdateSourceColumnMetadataCommandInput,
    cb: (err: any, data?: UpdateSourceColumnMetadataCommandOutput) => void
  ): void;
  updateSourceColumnMetadata(
    args: UpdateSourceColumnMetadataCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: UpdateSourceColumnMetadataCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateSourceMetadataCommand}
   */
  updateSourceMetadata(
    args: UpdateSourceMetadataCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<UpdateSourceMetadataCommandOutput>;
  updateSourceMetadata(
    args: UpdateSourceMetadataCommandInput,
    cb: (err: any, data?: UpdateSourceMetadataCommandOutput) => void
  ): void;
  updateSourceMetadata(
    args: UpdateSourceMetadataCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: UpdateSourceMetadataCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateSourceTableKeysCommand}
   */
  updateSourceTableKeys(
    args: UpdateSourceTableKeysCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<UpdateSourceTableKeysCommandOutput>;
  updateSourceTableKeys(
    args: UpdateSourceTableKeysCommandInput,
    cb: (err: any, data?: UpdateSourceTableKeysCommandOutput) => void
  ): void;
  updateSourceTableKeys(
    args: UpdateSourceTableKeysCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: UpdateSourceTableKeysCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateSourceTableMetadataCommand}
   */
  updateSourceTableMetadata(
    args: UpdateSourceTableMetadataCommandInput,
    options?: __HttpHandlerOptions
  ): Promise<UpdateSourceTableMetadataCommandOutput>;
  updateSourceTableMetadata(
    args: UpdateSourceTableMetadataCommandInput,
    cb: (err: any, data?: UpdateSourceTableMetadataCommandOutput) => void
  ): void;
  updateSourceTableMetadata(
    args: UpdateSourceTableMetadataCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: UpdateSourceTableMetadataCommandOutput) => void
  ): void;

  /**
   * @see {@link ListNamespaceGrantsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListNamespaceGrantsCommandOutput}.
   */
  paginateListNamespaceGrants(
    args: ListNamespaceGrantsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListNamespaceGrantsCommandOutput>;

  /**
   * @see {@link ListPlatformGrantsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPlatformGrantsCommandOutput}.
   */
  paginateListPlatformGrants(
    args?: ListPlatformGrantsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListPlatformGrantsCommandOutput>;

  /**
   * @see {@link ListPrincipalGrantsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPrincipalGrantsCommandOutput}.
   */
  paginateListPrincipalGrants(
    args: ListPrincipalGrantsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListPrincipalGrantsCommandOutput>;

  /**
   * @see {@link ListStudioChangeSetsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListStudioChangeSetsCommandOutput}.
   */
  paginateListStudioChangeSets(
    args: ListStudioChangeSetsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListStudioChangeSetsCommandOutput>;

  /**
   * @see {@link ListStudioHistoryCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListStudioHistoryCommandOutput}.
   */
  paginateListStudioHistory(
    args: ListStudioHistoryCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListStudioHistoryCommandOutput>;

  /**
   * @see {@link ListStudioQuestionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListStudioQuestionsCommandOutput}.
   */
  paginateListStudioQuestions(
    args: ListStudioQuestionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListStudioQuestionsCommandOutput>;

  /**
   * @see {@link ListMetricsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListMetricsCommandOutput}.
   */
  paginateListMetrics(
    args: ListMetricsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListMetricsCommandOutput>;

  /**
   * @see {@link ListNamespacesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListNamespacesCommandOutput}.
   */
  paginateListNamespaces(
    args?: ListNamespacesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListNamespacesCommandOutput>;

  /**
   * @see {@link ListOntologiesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListOntologiesCommandOutput}.
   */
  paginateListOntologies(
    args: ListOntologiesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListOntologiesCommandOutput>;

  /**
   * @see {@link ListOntologyVersionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListOntologyVersionsCommandOutput}.
   */
  paginateListOntologyVersions(
    args: ListOntologyVersionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListOntologyVersionsCommandOutput>;

  /**
   * @see {@link ListInducedDatasourcesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListInducedDatasourcesCommandOutput}.
   */
  paginateListInducedDatasources(
    args: ListInducedDatasourcesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListInducedDatasourcesCommandOutput>;

  /**
   * @see {@link ListInductionJobsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListInductionJobsCommandOutput}.
   */
  paginateListInductionJobs(
    args: ListInductionJobsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListInductionJobsCommandOutput>;

  /**
   * @see {@link ListProposalsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListProposalsCommandOutput}.
   */
  paginateListProposals(
    args: ListProposalsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListProposalsCommandOutput>;

  /**
   * @see {@link ListSourcesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListSourcesCommandOutput}.
   */
  paginateListSources(
    args: ListSourcesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListSourcesCommandOutput>;

  /**
   * @see {@link ListSourceScanJobsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListSourceScanJobsCommandOutput}.
   */
  paginateListSourceScanJobs(
    args: ListSourceScanJobsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListSourceScanJobsCommandOutput>;

  /**
   * @see {@link ListSourceTablesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListSourceTablesCommandOutput}.
   */
  paginateListSourceTables(
    args: ListSourceTablesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListSourceTablesCommandOutput>;
}

/**
 * @public
 */
export class ControlPlaneService extends ControlPlaneServiceClient implements ControlPlaneService {}
createAggregatedClient(commands, ControlPlaneService, { paginators });
