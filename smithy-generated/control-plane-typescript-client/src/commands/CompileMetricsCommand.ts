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
import type { CompileMetricsInput, CompileMetricsOutput } from "../models/models_0";
import { CompileMetrics$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
export { $Command };
/**
 * @public
 *
 * The input for {@link CompileMetricsCommand}.
 */
export interface CompileMetricsCommandInput extends CompileMetricsInput {}
/**
 * @public
 *
 * The output of {@link CompileMetricsCommand}.
 */
export interface CompileMetricsCommandOutput extends CompileMetricsOutput, __MetadataBearer {}

/**
 * Compile one EvaluateMetrics call to the statement it would run, without running it: the SQL on a SQL source,
 * the SPARQL on a graph source. The call is authorized, validated, bound, compiled and passed through the query
 * firewall exactly as EvaluateMetrics does it, so the statement returned is the one EvaluateMetrics hands to its
 * query engine (whose connection to the source runs it in the source's own dialect), and a call EvaluateMetrics
 * refuses before execution is refused here with the same code. Nothing is executed, so it
 * takes no `timeoutMs`. Reads the caller may make with EvaluateMetrics only: a metric outside the caller's
 * allowedMetrics grant is refused as an unknown one.
 *
 * Takes no `clientToken`: nothing is persisted, so a retry simply compiles again.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ControlPlaneServiceClient, CompileMetricsCommand } from "@coa/control-plane-client"; // ES Modules import
 * // const { ControlPlaneServiceClient, CompileMetricsCommand } = require("@coa/control-plane-client"); // CommonJS import
 * // import type { ControlPlaneServiceClientConfig } from "@coa/control-plane-client";
 * const config = {}; // type is ControlPlaneServiceClientConfig
 * const client = new ControlPlaneServiceClient(config);
 * const input = { // CompileMetricsInput
 *   entity: "STRING_VALUE", // required
 *   segments: [ // EvaluateSegmentList
 *     { // EvaluateSegment
 *       segment: "STRING_VALUE", // required
 *       preset: "STRING_VALUE",
 *       params: { // EvaluateParamMap
 *         "<keys>": "DOCUMENT_VALUE",
 *       },
 *       polarity: "STRING_VALUE",
 *       expectedRevision: Number("int"),
 *     },
 *   ],
 *   metrics: [ // MetricReferenceList
 *     "STRING_VALUE",
 *   ],
 *   read: "count" || "members",
 *   groupBy: [ // EvaluateGroupByList
 *     { // EvaluateGroupBy
 *       field: "STRING_VALUE", // required
 *       grain: "DAY" || "WEEK" || "MONTH" || "QUARTER" || "YEAR",
 *     },
 *   ],
 *   filters: [ // EvaluateFilterList
 *     { // EvaluateFilter
 *       dimension: "STRING_VALUE",
 *       operator: "equals" || "notEquals" || "gt" || "gte" || "lt" || "lte",
 *       values: [ // EvaluateFilterValueList
 *         "DOCUMENT_VALUE",
 *       ],
 *       field: "STRING_VALUE",
 *       op: "eq" || "ne" || "gt" || "lt" || "gte" || "lte",
 *       value: "DOCUMENT_VALUE",
 *     },
 *   ],
 *   timeRange: { // EvaluateTimeRange
 *     start: "STRING_VALUE",
 *     end: "STRING_VALUE",
 *     period: "STRING_VALUE",
 *     basePeriod: "STRING_VALUE",
 *     reference: "STRING_VALUE",
 *     calendar: "STRING_VALUE",
 *   },
 *   orderBy: [ // EvaluateOrderByList
 *     "STRING_VALUE",
 *   ],
 *   limit: Number("int"),
 *   maxMembers: Number("int"),
 *   expectedMetricRevisions: { // EvaluateRevisionMap
 *     "<keys>": Number("int"),
 *   },
 *   segmentLogic: "AND" || "OR",
 *   segmentGroups: [ // EvaluateSegmentGroupList
 *     { // EvaluateSegmentGroup
 *       logic: "AND" || "OR", // required
 *       segments: [ // required
 *         {
 *           segment: "STRING_VALUE", // required
 *           preset: "STRING_VALUE",
 *           params: {
 *             "<keys>": "DOCUMENT_VALUE",
 *           },
 *           polarity: "STRING_VALUE",
 *           expectedRevision: Number("int"),
 *         },
 *       ],
 *     },
 *   ],
 *   namespaceId: "STRING_VALUE", // required
 * };
 * const command = new CompileMetricsCommand(input);
 * const response = await client.send(command);
 * // { // CompileMetricsOutput
 * //   status: "ok" || "refused", // required
 * //   code: "STRING_VALUE",
 * //   message: "STRING_VALUE",
 * //   profileVersion: "STRING_VALUE",
 * //   language: "SQL" || "SPARQL",
 * //   dialect: "STRING_VALUE",
 * //   dataSourceId: "STRING_VALUE",
 * //   query: "STRING_VALUE",
 * //   warnings: [ // EvaluateWarningList
 * //     { // EvaluateWarning
 * //       code: "STRING_VALUE", // required
 * //       metric: "STRING_VALUE", // required
 * //       message: "STRING_VALUE", // required
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param CompileMetricsCommandInput - {@link CompileMetricsCommandInput}
 * @returns {@link CompileMetricsCommandOutput}
 * @see {@link CompileMetricsCommandInput} for command's `input` shape.
 * @see {@link CompileMetricsCommandOutput} for command's `response` shape.
 * @see {@link ControlPlaneServiceClientResolvedConfig | config} for ControlPlaneServiceClient's `config` shape.
 *
 * @throws {@link ValidationError} (client fault)
 *  Standard error structure. The metric operations, and any operation whose error body carries `code`, answer with
 * `X-Amzn-ErrorType` naming the shape, which a restJson1 client reads before a body `code` member: the client raises
 * the modelled type, and `code` stays the reason.
 *
 * @throws {@link NotFoundError} (client fault)
 *  Returned with HTTP 404 when the requested resource does not exist.
 *
 * @throws {@link AccessDeniedError} (client fault)
 *  Returned with HTTP 403 when the caller lacks permission to perform the requested operation.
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
 * @example The SQL behind revenue of real customers
 * ```javascript
 * //
 * const input = {
 *   entity: "customer",
 *   metrics: [
 *     "revenue"
 *   ],
 *   namespaceId: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
 *   segments: [
 *     {
 *       segment: "real"
 *     }
 *   ]
 * };
 * const command = new CompileMetricsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   dataSourceId: "warehouse-pg-01",
 *   dialect: "POSTGRESQL",
 *   language: "SQL",
 *   query: "SELECT SUM(f.amount) AS sum_value, COUNT(f.amount) AS value_count, COUNT(*) AS row_count, COUNT(DISTINCT f.order_id) AS fact_count
 * FROM orders f
 * WHERE EXISTS (SELECT 1 FROM customers s0 WHERE s0.customer_id = f.customer_id AND s0.is_test = FALSE)",
 *   status: "ok"
 * }
 * *\/
 * ```
 *
 * @example A metric the caller cannot read is refused as an unknown one
 * ```javascript
 * //
 * const input = {
 *   entity: "customer",
 *   metrics: [
 *     "margin"
 *   ],
 *   namespaceId: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d"
 * };
 * const command = new CompileMetricsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   code: "unknown_metric",
 *   status: "refused"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class CompileMetricsCommand extends $Command
  .classBuilder<
    CompileMetricsCommandInput,
    CompileMetricsCommandOutput,
    ControlPlaneServiceClientResolvedConfig,
    ServiceInputTypes,
    ServiceOutputTypes
  >()
  .ep(commonParams)
  .m(function (this: any, Command: any, cs: any, config: ControlPlaneServiceClientResolvedConfig, o: any) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
  })
  .s("ControlPlaneService", "CompileMetrics", {})
  .n("ControlPlaneServiceClient", "CompileMetricsCommand")
  .sc(CompileMetrics$)
  .build() {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CompileMetricsInput;
      output: CompileMetricsOutput;
    };
    sdk: {
      input: CompileMetricsCommandInput;
      output: CompileMetricsCommandOutput;
    };
  };
}
