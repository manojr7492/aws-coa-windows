// smithy-typescript generated code
import { getEndpointPlugin } from "@smithy/middleware-endpoint";
import { Command as $Command } from "@smithy/smithy-client";
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import type {
  ControlPlaneServiceClientResolvedConfig,
  ServiceInputTypes,
  ServiceOutputTypes,
} from "../ControlPlaneServiceClient";
import { commonParams } from "../endpoint/EndpointParameters";
import type { ImportMetricsInput, ImportMetricsOutput } from "../models/models_0";
import { ImportMetrics$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
export { $Command };
/**
 * @public
 *
 * The input for {@link ImportMetricsCommand}.
 */
export interface ImportMetricsCommandInput extends ImportMetricsInput {}
/**
 * @public
 *
 * The output of {@link ImportMetricsCommand}.
 */
export interface ImportMetricsCommandOutput extends ImportMetricsOutput, __MetadataBearer {}

/**
 * Import a selected metric file, atomically for synchronous formats or through unchanged OSI.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ControlPlaneServiceClient, ImportMetricsCommand } from "@coa/control-plane-client"; // ES Modules import
 * // const { ControlPlaneServiceClient, ImportMetricsCommand } = require("@coa/control-plane-client"); // CommonJS import
 * // import type { ControlPlaneServiceClientConfig } from "@coa/control-plane-client";
 * const config = {}; // type is ControlPlaneServiceClientConfig
 * const client = new ControlPlaneServiceClient(config);
 * const input = { // ImportMetricsInput
 *   namespaceId: "STRING_VALUE", // required
 *   documentFormat: "coa-native" || "ossie" || "metric-records" || "governed-documents" || "osi", // required
 *   content: "STRING_VALUE",
 *   s3Key: "STRING_VALUE",
 *   documents: [ // DocumentList
 *     "DOCUMENT_VALUE",
 *   ],
 *   loss: [
 *     "DOCUMENT_VALUE",
 *   ],
 *   dataSourceId: "STRING_VALUE",
 *   replace: true || false,
 *   acceptLosses: true || false,
 *   dryRun: true || false,
 *   clientToken: "STRING_VALUE",
 * };
 * const command = new ImportMetricsCommand(input);
 * const response = await client.send(command);
 * // { // ImportMetricsOutput
 * //   statusCode: Number("int"),
 * //   documentFormat: "coa-native" || "ossie" || "metric-records" || "governed-documents" || "osi", // required
 * //   result: { // MetricImportResult Union: only one key present
 * //     governedDocuments: { // GovernedDocumentsImportReport
 * //       imported: Number("int"), // required
 * //       refused: [ // DocumentList // required
 * //         "DOCUMENT_VALUE",
 * //       ],
 * //     },
 * //     coaNative: { // CoaNativeImportReport
 * //       imported: Number("int"), // required
 * //       refused: [ // required
 * //         "DOCUMENT_VALUE",
 * //       ],
 * //       loss: [ // required
 * //         "DOCUMENT_VALUE",
 * //       ],
 * //       warnings: [ // InterchangeReportList
 * //         { // InterchangeReportItem
 * //           object: "STRING_VALUE", // required
 * //           path: "STRING_VALUE", // required
 * //           reason: "STRING_VALUE", // required
 * //           message: "STRING_VALUE", // required
 * //         },
 * //       ],
 * //     },
 * //     ossie: { // OssieImportReport
 * //       imported: Number("int"), // required
 * //       refused: [ // required
 * //         "DOCUMENT_VALUE",
 * //       ],
 * //       carried: [ // InterchangeCarriedList // required
 * //         { // InterchangeCarriedItem
 * //           object: "STRING_VALUE", // required
 * //           vendorName: "STRING_VALUE", // required
 * //         },
 * //       ],
 * //       conversions: [ // required
 * //         {
 * //           object: "STRING_VALUE", // required
 * //           path: "STRING_VALUE", // required
 * //           reason: "STRING_VALUE", // required
 * //           message: "STRING_VALUE", // required
 * //         },
 * //       ],
 * //       losses: [ // required
 * //         {
 * //           object: "STRING_VALUE", // required
 * //           path: "STRING_VALUE", // required
 * //           reason: "STRING_VALUE", // required
 * //           message: "STRING_VALUE", // required
 * //         },
 * //       ],
 * //     },
 * //     metricRecords: { // MetricRecordsImportReport
 * //       created: [ // MetricNameList // required
 * //         "STRING_VALUE",
 * //       ],
 * //       warnings: [ // required
 * //         {
 * //           object: "STRING_VALUE", // required
 * //           path: "STRING_VALUE", // required
 * //           reason: "STRING_VALUE", // required
 * //           message: "STRING_VALUE", // required
 * //         },
 * //       ],
 * //     },
 * //     osi: { // ImportOsiOutput
 * //       datasetsResolved: Number("int"), // required
 * //       metricsCreated: Number("int"), // required
 * //       metricsUpdated: Number("int"), // required
 * //       warnings: [ // OsiWarningList
 * //         "STRING_VALUE",
 * //       ],
 * //       jobId: "STRING_VALUE",
 * //       status: "STRING_VALUE",
 * //     },
 * //     validation: { // MetricImportValidationReport
 * //       valid: true || false, // required
 * //       code: "STRING_VALUE",
 * //       message: "STRING_VALUE",
 * //       path: "STRING_VALUE",
 * //       rule: "STRING_VALUE",
 * //       refusals: [ // ValidationRefusalList
 * //         { // ValidationRefusal
 * //           path: "STRING_VALUE", // required
 * //           code: "STRING_VALUE", // required
 * //           message: "STRING_VALUE", // required
 * //         },
 * //       ],
 * //       losses: [ // ValidationLossList
 * //         { // ValidationLoss
 * //           object: "STRING_VALUE", // required
 * //           path: "STRING_VALUE", // required
 * //           reason: "STRING_VALUE", // required
 * //           message: "STRING_VALUE", // required
 * //         },
 * //       ],
 * //       warnings: [
 * //         {
 * //           object: "STRING_VALUE", // required
 * //           path: "STRING_VALUE", // required
 * //           reason: "STRING_VALUE", // required
 * //           message: "STRING_VALUE", // required
 * //         },
 * //       ],
 * //     },
 * //   },
 * // };
 *
 * ```
 *
 * @param ImportMetricsCommandInput - {@link ImportMetricsCommandInput}
 * @returns {@link ImportMetricsCommandOutput}
 * @see {@link ImportMetricsCommandInput} for command's `input` shape.
 * @see {@link ImportMetricsCommandOutput} for command's `response` shape.
 * @see {@link ControlPlaneServiceClientResolvedConfig | config} for ControlPlaneServiceClient's `config` shape.
 *
 * @throws {@link ValidationError} (client fault)
 *  Standard error structure. The metric operations, and any operation whose error body carries `code`, answer with
 * `X-Amzn-ErrorType` naming the shape, which a restJson1 client reads before a body `code` member: the client raises
 * the modelled type, and `code` stays the reason.
 *
 * @throws {@link ConflictError} (client fault)
 *  Returned with HTTP 409 when a request conflicts with the current state of the resource, such as a duplicate.
 *
 * @throws {@link AccessDeniedError} (client fault)
 *  Returned with HTTP 403 when the caller lacks permission to perform the requested operation.
 *
 * @throws {@link NotFoundError} (client fault)
 *  Returned with HTTP 404 when the requested resource does not exist.
 *
 * @throws {@link ServiceUnavailableError} (server fault)
 *  Returned with HTTP 503 when the service, or a required dependency (including
 * one it needs to handle the request safely), is temporarily unavailable. For
 * example, a create that
 * carries a `clientToken` fails closed with this error when the retry-safety
 * store cannot be reached, rather than risk running the create twice. Retry
 * the request (with the same `clientToken`) after a backoff.
 *
 * @throws {@link InternalServerError} (server fault)
 *  Returned with HTTP 500 when the service fails unexpectedly. The message is a
 * fixed, generic description; the underlying cause is logged, never returned.
 *
 * @throws {@link ControlPlaneServiceServiceException}
 * <p>Base exception class for all service exceptions from ControlPlaneService service.</p>
 *
 *
 * @example Validate governed documents without writing
 * ```javascript
 * //
 * const input = {
 *   dataSourceId: "warehouse-pg-01",
 *   documentFormat: "governed-documents",
 *   documents:   [],
 *   dryRun: true,
 *   namespaceId: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d"
 * };
 * const command = new ImportMetricsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   documentFormat: "governed-documents",
 *   result: {
 *     validation: {
 *       valid: true
 *     }
 *   }
 * }
 * *\/
 * ```
 *
 * @example Import a metric-record file from an upload
 * ```javascript
 * //
 * const input = {
 *   documentFormat: "metric-records",
 *   namespaceId: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
 *   s3Key: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d/imports/u-64c5aa6554b57c4c9399936bbf728ca7/3f2c9e1a-7b4d-4e8f-9a6b-1c2d3e4f5a6b/metrics.yaml"
 * };
 * const command = new ImportMetricsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   documentFormat: "metric-records",
 *   result: {
 *     metricRecords: {
 *       created: [
 *         "orders"
 *       ],
 *       warnings:       []
 *     }
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ImportMetricsCommand extends $Command
  .classBuilder<
    ImportMetricsCommandInput,
    ImportMetricsCommandOutput,
    ControlPlaneServiceClientResolvedConfig,
    ServiceInputTypes,
    ServiceOutputTypes
  >()
  .ep(commonParams)
  .m(function (this: any, Command: any, cs: any, config: ControlPlaneServiceClientResolvedConfig, o: any) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
  })
  .s("ControlPlaneService", "ImportMetrics", {})
  .n("ControlPlaneServiceClient", "ImportMetricsCommand")
  .sc(ImportMetrics$)
  .build() {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ImportMetricsInput;
      output: ImportMetricsOutput;
    };
    sdk: {
      input: ImportMetricsCommandInput;
      output: ImportMetricsCommandOutput;
    };
  };
}
