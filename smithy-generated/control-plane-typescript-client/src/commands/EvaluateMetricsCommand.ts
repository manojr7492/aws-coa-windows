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
import type { EvaluateMetricsInput, EvaluateMetricsOutput } from "../models/models_0";
import { EvaluateMetrics$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
export { $Command };
/**
 * @public
 *
 * The input for {@link EvaluateMetricsCommand}.
 */
export interface EvaluateMetricsCommandInput extends EvaluateMetricsInput {}
/**
 * @public
 *
 * The output of {@link EvaluateMetricsCommand}.
 */
export interface EvaluateMetricsCommandOutput extends EvaluateMetricsOutput, __MetadataBearer {}

/**
 * Evaluate governed metrics over one entity's members in a single structured
 * call (Tier 1). The call names only declared objects; anything else is
 * refused with a typed code, and a refused call never falls back to another
 * tier. Values are exact: decimals travel as strings, never floats.
 * On a graph source, a metric filtered by a segment is evaluated with that segment ANDed with the call's. The
 * segment must select the call's entity, and the call's entity must be the graph source's member entity
 * (`incompatible_member`). A filtered metric can't be named beside a differently filtered metric, or with
 * top-level segments or segment groups the call ORs (`unsupported_capability`). The filter's segment counts
 * toward the call's segment limit (8 unless the deployment sets another), so the call itself can name one fewer;
 * and a call that only excludes segments is refused for a filtered metric as for any other, although the
 * filter's segment includes members.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ControlPlaneServiceClient, EvaluateMetricsCommand } from "@coa/control-plane-client"; // ES Modules import
 * // const { ControlPlaneServiceClient, EvaluateMetricsCommand } = require("@coa/control-plane-client"); // CommonJS import
 * // import type { ControlPlaneServiceClientConfig } from "@coa/control-plane-client";
 * const config = {}; // type is ControlPlaneServiceClientConfig
 * const client = new ControlPlaneServiceClient(config);
 * const input = { // EvaluateMetricsInput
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
 *   timeoutMs: Number("int"),
 * };
 * const command = new EvaluateMetricsCommand(input);
 * const response = await client.send(command);
 * // { // EvaluateMetricsOutput
 * //   status: "ok" || "refused", // required
 * //   code: "STRING_VALUE",
 * //   message: "STRING_VALUE",
 * //   value: "DOCUMENT_VALUE",
 * //   groups: [ // EvaluateGroupList
 * //     { // EvaluateGroup
 * //       key: "DOCUMENT_VALUE", // required
 * //       value: "DOCUMENT_VALUE", // required
 * //     },
 * //   ],
 * //   overlap: true || false,
 * //   grain: "STRING_VALUE",
 * //   resolvedRange: { // EvaluateResolvedRange
 * //     start: "STRING_VALUE", // required
 * //     end: "STRING_VALUE", // required
 * //   },
 * //   answerExecutions: Number("int"), // required
 * //   query: "STRING_VALUE",
 * //   profileVersion: "STRING_VALUE",
 * //   remoteCancellation: "STRING_VALUE",
 * //   members: [ // EvaluateMemberList
 * //     "DOCUMENT_VALUE",
 * //   ],
 * //   columns: [ // EvaluateColumnList
 * //     { // EvaluateColumn
 * //       name: "STRING_VALUE", // required
 * //       role: "STRING_VALUE", // required
 * //       datatype: "STRING_VALUE", // required
 * //     },
 * //   ],
 * //   rows: [ // EvaluateRowList
 * //     [ // EvaluateRow
 * //       "DOCUMENT_VALUE",
 * //     ],
 * //   ],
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
 * @param EvaluateMetricsCommandInput - {@link EvaluateMetricsCommandInput}
 * @returns {@link EvaluateMetricsCommandOutput}
 * @see {@link EvaluateMetricsCommandInput} for command's `input` shape.
 * @see {@link EvaluateMetricsCommandOutput} for command's `response` shape.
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
 * @example Revenue of real customers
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
 * const command = new EvaluateMetricsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   answerExecutions: 1,
 *   status: "ok",
 *   value: "180.00"
 * }
 * *\/
 * ```
 *
 * @example Demo only (the local graph seam, not a deployed API): viewing minutes of sports-watching housemates, by DMA
 * ```javascript
 * //
 * const input = {
 *   entity: "housemate",
 *   groupBy: [
 *     {
 *       field: "housemates.dma"
 *     }
 *   ],
 *   metrics: [
 *     "total_minutes"
 *   ],
 *   namespaceId: "7c6f0e5a-0000-4000-8000-000000000001",
 *   segments: [
 *     {
 *       params: {
 *         genre: "https://example.test/tv/id/genre/sports",
 *         minMinutes: 30
 *       },
 *       segment: "watched_genre"
 *     }
 *   ]
 * };
 * const command = new EvaluateMetricsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   answerExecutions: 1,
 *   columns: [
 *     {
 *       datatype: "string",
 *       name: "housemates.dma",
 *       role: "dimension"
 *     },
 *     {
 *       datatype: "decimal",
 *       name: "total_minutes",
 *       role: "measure"
 *     }
 *   ],
 *   groups: [
 *     {
 *       key: "Chicago",
 *       value: "210"
 *     },
 *     {
 *       key: "Los Angeles",
 *       value: "105"
 *     },
 *     {
 *       key: "New York",
 *       value: "270"
 *     }
 *   ],
 *   rows: [
 *     [
 *       "Chicago",
 *       "210"
 *     ],
 *     [
 *       "Los Angeles",
 *       "105"
 *     ],
 *     [
 *       "New York",
 *       "270"
 *     ]
 *   ],
 *   status: "ok"
 * }
 * *\/
 * ```
 *
 * @example A filter on a field not declared filterable is refused
 * ```javascript
 * //
 * const input = {
 *   entity: "customer",
 *   filters: [
 *     {
 *       field: "orders.secret",
 *       op: "eq",
 *       value: "x"
 *     }
 *   ],
 *   metrics: [
 *     "revenue"
 *   ],
 *   namespaceId: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d"
 * };
 * const command = new EvaluateMetricsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   answerExecutions: 0,
 *   code: "undeclared_filter",
 *   status: "refused"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class EvaluateMetricsCommand extends $Command
  .classBuilder<
    EvaluateMetricsCommandInput,
    EvaluateMetricsCommandOutput,
    ControlPlaneServiceClientResolvedConfig,
    ServiceInputTypes,
    ServiceOutputTypes
  >()
  .ep(commonParams)
  .m(function (this: any, Command: any, cs: any, config: ControlPlaneServiceClientResolvedConfig, o: any) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
  })
  .s("ControlPlaneService", "EvaluateMetrics", {})
  .n("ControlPlaneServiceClient", "EvaluateMetricsCommand")
  .sc(EvaluateMetrics$)
  .build() {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: EvaluateMetricsInput;
      output: EvaluateMetricsOutput;
    };
    sdk: {
      input: EvaluateMetricsCommandInput;
      output: EvaluateMetricsCommandOutput;
    };
  };
}
