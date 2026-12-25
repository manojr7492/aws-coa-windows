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
import type { UpdateMetricInput, UpdateMetricOutput } from "../models/models_0";
import { UpdateMetric$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
export { $Command };
/**
 * @public
 *
 * The input for {@link UpdateMetricCommand}.
 */
export interface UpdateMetricCommandInput extends UpdateMetricInput {}
/**
 * @public
 *
 * The output of {@link UpdateMetricCommand}.
 */
export interface UpdateMetricCommandOutput extends UpdateMetricOutput, __MetadataBearer {}

/**
 * Replace an existing metric definition. A body with no `fragment` over a stored fragment metric would turn it into
 * a raw SQL metric: without `view=models` that is refused with ConflictError `kind_mismatch`, and nothing changes.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ControlPlaneServiceClient, UpdateMetricCommand } from "@coa/control-plane-client"; // ES Modules import
 * // const { ControlPlaneServiceClient, UpdateMetricCommand } = require("@coa/control-plane-client"); // CommonJS import
 * // import type { ControlPlaneServiceClientConfig } from "@coa/control-plane-client";
 * const config = {}; // type is ControlPlaneServiceClientConfig
 * const client = new ControlPlaneServiceClient(config);
 * const input = { // UpdateMetricInput
 *   namespaceId: "STRING_VALUE", // required
 *   name: "STRING_VALUE", // required
 *   view: "metrics" || "models" || "model",
 *   label: "STRING_VALUE",
 *   description: "STRING_VALUE", // required
 *   expression: { // MetricExpression
 *     dialects: [ // MetricDialectList // required
 *       { // MetricDialect
 *         dialect: "POSTGRESQL" || "TRINO" || "REDSHIFT" || "SNOWFLAKE" || "DATABRICKS" || "MYSQL", // required
 *         expression: "STRING_VALUE", // required
 *       },
 *     ],
 *   },
 *   dataSourceId: "STRING_VALUE", // required
 *   sourceTable: "STRING_VALUE", // required
 *   defaultTimeGrain: "DAY" || "WEEK" || "MONTH" || "QUARTER" || "YEAR",
 *   unit: "STRING_VALUE",
 *   returnType: "STRING_VALUE",
 *   aiContext: { // MetricAiContext
 *     synonyms: [ // SynonymList
 *       "STRING_VALUE",
 *     ],
 *     instructions: "STRING_VALUE",
 *     examples: [ // ExampleList
 *       "STRING_VALUE",
 *     ],
 *   },
 *   ontologyConcepts: [ // OntologyConceptList
 *     "STRING_VALUE",
 *   ],
 *   fragment: { // FragmentSpec
 *     memberKey: "STRING_VALUE", // required
 *     joins: [ // MetricJoinList
 *       { // MetricJoin
 *         table: "STRING_VALUE", // required
 *         alias: "STRING_VALUE", // required
 *         on: [ // JoinOnList // required
 *           { // JoinOn
 *             left: "STRING_VALUE", // required
 *             right: "STRING_VALUE", // required
 *           },
 *         ],
 *         relationship: "ONE_TO_ONE" || "MANY_TO_ONE" || "ONE_TO_MANY",
 *       },
 *     ],
 *     filters: [ // MetricFilterList
 *       { // MetricFilter
 *         column: "STRING_VALUE", // required
 *         op: "EQ" || "NE" || "GT" || "LT" || "GTE" || "LTE", // required
 *         param: "STRING_VALUE",
 *         value: "STRING_VALUE",
 *       },
 *     ],
 *     parameters: [ // MetricParameterList
 *       { // MetricParameter
 *         name: "STRING_VALUE", // required
 *         type: "NUMBER" || "ENUM" || "TIME_WINDOW" || "ENTITY", // required
 *         defaultValue: "STRING_VALUE",
 *         minimum: Number("double"),
 *         maximum: Number("double"),
 *         allowedValues: [ // MetricAllowedValueList
 *           "STRING_VALUE",
 *         ],
 *         entityClass: "STRING_VALUE",
 *         omitWhenNegated: true || false,
 *       },
 *     ],
 *     presets: { // PresetMap
 *       "<keys>": { // PresetBindingMap
 *         "<keys>": "STRING_VALUE",
 *       },
 *     },
 *     dimensions: { // DimensionMap
 *       "<keys>": "STRING_VALUE",
 *     },
 *     dimensionJoins: { // DimensionJoinMap
 *       "<keys>": {
 *         table: "STRING_VALUE", // required
 *         alias: "STRING_VALUE", // required
 *         on: [ // required
 *           {
 *             left: "STRING_VALUE", // required
 *             right: "STRING_VALUE", // required
 *           },
 *         ],
 *         relationship: "ONE_TO_ONE" || "MANY_TO_ONE" || "ONE_TO_MANY",
 *       },
 *     },
 *     subject: [ // FragmentStringList
 *       "STRING_VALUE",
 *     ],
 *     numeric: [
 *       "STRING_VALUE",
 *     ],
 *     measures: [ // MetricMeasureList
 *       { // MetricMeasure
 *         name: "STRING_VALUE", // required
 *         agg: "COUNT" || "SUM" || "AVG" || "MIN" || "MAX", // required
 *         joins: [
 *           {
 *             table: "STRING_VALUE", // required
 *             alias: "STRING_VALUE", // required
 *             on: [ // required
 *               {
 *                 left: "STRING_VALUE", // required
 *                 right: "STRING_VALUE", // required
 *               },
 *             ],
 *             relationship: "ONE_TO_ONE" || "MANY_TO_ONE" || "ONE_TO_MANY",
 *           },
 *         ],
 *         column: "STRING_VALUE",
 *         parameters: [
 *           {
 *             name: "STRING_VALUE", // required
 *             type: "NUMBER" || "ENUM" || "TIME_WINDOW" || "ENTITY", // required
 *             defaultValue: "STRING_VALUE",
 *             minimum: Number("double"),
 *             maximum: Number("double"),
 *             allowedValues: [
 *               "STRING_VALUE",
 *             ],
 *             entityClass: "STRING_VALUE",
 *             omitWhenNegated: true || false,
 *           },
 *         ],
 *         filters: [
 *           {
 *             column: "STRING_VALUE", // required
 *             op: "EQ" || "NE" || "GT" || "LT" || "GTE" || "LTE", // required
 *             param: "STRING_VALUE",
 *             value: "STRING_VALUE",
 *           },
 *         ],
 *       },
 *     ],
 *   },
 * };
 * const command = new UpdateMetricCommand(input);
 * const response = await client.send(command);
 * // { // UpdateMetricOutput
 * //   metric: { // MetricDefinition
 * //     metricId: "STRING_VALUE",
 * //     namespaceId: "STRING_VALUE",
 * //     name: "STRING_VALUE", // required
 * //     label: "STRING_VALUE",
 * //     description: "STRING_VALUE", // required
 * //     expression: { // MetricExpression
 * //       dialects: [ // MetricDialectList // required
 * //         { // MetricDialect
 * //           dialect: "POSTGRESQL" || "TRINO" || "REDSHIFT" || "SNOWFLAKE" || "DATABRICKS" || "MYSQL", // required
 * //           expression: "STRING_VALUE", // required
 * //         },
 * //       ],
 * //     },
 * //     dataSourceId: "STRING_VALUE", // required
 * //     sourceTable: "STRING_VALUE", // required
 * //     defaultTimeGrain: "DAY" || "WEEK" || "MONTH" || "QUARTER" || "YEAR",
 * //     unit: "STRING_VALUE",
 * //     returnType: "STRING_VALUE",
 * //     aiContext: { // MetricAiContext
 * //       synonyms: [ // SynonymList
 * //         "STRING_VALUE",
 * //       ],
 * //       instructions: "STRING_VALUE",
 * //       examples: [ // ExampleList
 * //         "STRING_VALUE",
 * //       ],
 * //     },
 * //     ontologyConcepts: [ // OntologyConceptList
 * //       "STRING_VALUE",
 * //     ],
 * //     definedBy: "STRING_VALUE",
 * //     effectiveFrom: "STRING_VALUE",
 * //   },
 * //   model: { // Metric
 * //     metricId: "STRING_VALUE", // required
 * //     name: "STRING_VALUE", // required
 * //     label: "STRING_VALUE",
 * //     description: "STRING_VALUE",
 * //     kind: "raw" || "fragment" || "aggregate", // required
 * //     unit: "STRING_VALUE",
 * //     returnType: "STRING_VALUE",
 * //     defaultTimeGrain: "DAY" || "WEEK" || "MONTH" || "QUARTER" || "YEAR",
 * //     aiContext: {
 * //       synonyms: [
 * //         "STRING_VALUE",
 * //       ],
 * //       instructions: "STRING_VALUE",
 * //       examples: [
 * //         "STRING_VALUE",
 * //       ],
 * //     },
 * //     ontologyConcepts: [
 * //       "STRING_VALUE",
 * //     ],
 * //     definedBy: "STRING_VALUE",
 * //     effectiveFrom: "STRING_VALUE",
 * //     revision: Number("int"), // required
 * //     sql: { // MetricSqlBody
 * //       expression: {
 * //         dialects: [ // required
 * //           {
 * //             dialect: "POSTGRESQL" || "TRINO" || "REDSHIFT" || "SNOWFLAKE" || "DATABRICKS" || "MYSQL", // required
 * //             expression: "STRING_VALUE", // required
 * //           },
 * //         ],
 * //       },
 * //       dataSourceId: "STRING_VALUE", // required
 * //       sourceTable: "STRING_VALUE",
 * //     },
 * //     sparql: { // MetricSparqlBody
 * //       query: "STRING_VALUE",
 * //       dataSourceId: "STRING_VALUE", // required
 * //     },
 * //     fragment: { // MetricFragmentBody
 * //       spec: { // FragmentSpec
 * //         memberKey: "STRING_VALUE", // required
 * //         joins: [ // MetricJoinList
 * //           { // MetricJoin
 * //             table: "STRING_VALUE", // required
 * //             alias: "STRING_VALUE", // required
 * //             on: [ // JoinOnList // required
 * //               { // JoinOn
 * //                 left: "STRING_VALUE", // required
 * //                 right: "STRING_VALUE", // required
 * //               },
 * //             ],
 * //             relationship: "ONE_TO_ONE" || "MANY_TO_ONE" || "ONE_TO_MANY",
 * //           },
 * //         ],
 * //         filters: [ // MetricFilterList
 * //           { // MetricFilter
 * //             column: "STRING_VALUE", // required
 * //             op: "EQ" || "NE" || "GT" || "LT" || "GTE" || "LTE", // required
 * //             param: "STRING_VALUE",
 * //             value: "STRING_VALUE",
 * //           },
 * //         ],
 * //         parameters: [ // MetricParameterList
 * //           { // MetricParameter
 * //             name: "STRING_VALUE", // required
 * //             type: "NUMBER" || "ENUM" || "TIME_WINDOW" || "ENTITY", // required
 * //             defaultValue: "STRING_VALUE",
 * //             minimum: Number("double"),
 * //             maximum: Number("double"),
 * //             allowedValues: [ // MetricAllowedValueList
 * //               "STRING_VALUE",
 * //             ],
 * //             entityClass: "STRING_VALUE",
 * //             omitWhenNegated: true || false,
 * //           },
 * //         ],
 * //         presets: { // PresetMap
 * //           "<keys>": { // PresetBindingMap
 * //             "<keys>": "STRING_VALUE",
 * //           },
 * //         },
 * //         dimensions: { // DimensionMap
 * //           "<keys>": "STRING_VALUE",
 * //         },
 * //         dimensionJoins: { // DimensionJoinMap
 * //           "<keys>": {
 * //             table: "STRING_VALUE", // required
 * //             alias: "STRING_VALUE", // required
 * //             on: [ // required
 * //               {
 * //                 left: "STRING_VALUE", // required
 * //                 right: "STRING_VALUE", // required
 * //               },
 * //             ],
 * //             relationship: "ONE_TO_ONE" || "MANY_TO_ONE" || "ONE_TO_MANY",
 * //           },
 * //         },
 * //         subject: [ // FragmentStringList
 * //           "STRING_VALUE",
 * //         ],
 * //         numeric: [
 * //           "STRING_VALUE",
 * //         ],
 * //         measures: [ // MetricMeasureList
 * //           { // MetricMeasure
 * //             name: "STRING_VALUE", // required
 * //             agg: "COUNT" || "SUM" || "AVG" || "MIN" || "MAX", // required
 * //             joins: [
 * //               {
 * //                 table: "STRING_VALUE", // required
 * //                 alias: "STRING_VALUE", // required
 * //                 on: [ // required
 * //                   {
 * //                     left: "STRING_VALUE", // required
 * //                     right: "STRING_VALUE", // required
 * //                   },
 * //                 ],
 * //                 relationship: "ONE_TO_ONE" || "MANY_TO_ONE" || "ONE_TO_MANY",
 * //               },
 * //             ],
 * //             column: "STRING_VALUE",
 * //             parameters: [
 * //               {
 * //                 name: "STRING_VALUE", // required
 * //                 type: "NUMBER" || "ENUM" || "TIME_WINDOW" || "ENTITY", // required
 * //                 defaultValue: "STRING_VALUE",
 * //                 minimum: Number("double"),
 * //                 maximum: Number("double"),
 * //                 allowedValues: [
 * //                   "STRING_VALUE",
 * //                 ],
 * //                 entityClass: "STRING_VALUE",
 * //                 omitWhenNegated: true || false,
 * //               },
 * //             ],
 * //             filters: [
 * //               {
 * //                 column: "STRING_VALUE", // required
 * //                 op: "EQ" || "NE" || "GT" || "LT" || "GTE" || "LTE", // required
 * //                 param: "STRING_VALUE",
 * //                 value: "STRING_VALUE",
 * //               },
 * //             ],
 * //           },
 * //         ],
 * //       },
 * //       dataSourceId: "STRING_VALUE", // required
 * //       sourceTable: "STRING_VALUE",
 * //     },
 * //     aggregate: { // MetricAggregateBody
 * //       dataset: "STRING_VALUE",
 * //       measure: { // MetricAggregateMeasure
 * //         agg: "STRING_VALUE", // required
 * //         field: "STRING_VALUE",
 * //       },
 * //       filters: [ // AggregateFilterList
 * //         { // AggregateFilter
 * //           segment: "STRING_VALUE", // required
 * //           values: { // AggregateFilterValues
 * //             "<keys>": "STRING_VALUE",
 * //           },
 * //         },
 * //       ],
 * //       allowedDimensions: [ // MetricFieldList
 * //         "STRING_VALUE",
 * //       ],
 * //     },
 * //   },
 * //   warnings: [ // ValidationWarningList
 * //     { // ValidationWarning
 * //       field: "STRING_VALUE", // required
 * //       message: "STRING_VALUE", // required
 * //       severity: "ERROR" || "WARNING" || "INFO", // required
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param UpdateMetricCommandInput - {@link UpdateMetricCommandInput}
 * @returns {@link UpdateMetricCommandOutput}
 * @see {@link UpdateMetricCommandInput} for command's `input` shape.
 * @see {@link UpdateMetricCommandOutput} for command's `response` shape.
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
 * @throws {@link ConflictError} (client fault)
 *  Returned with HTTP 409 when a request conflicts with the current state of the resource, such as a duplicate.
 *
 * @throws {@link AccessDeniedError} (client fault)
 *  Returned with HTTP 403 when the caller lacks permission to perform the requested operation.
 *
 * @throws {@link InternalServerError} (server fault)
 *  Returned with HTTP 500 when the service fails unexpectedly. The message is a
 * fixed, generic description; the underlying cause is logged, never returned.
 *
 * @throws {@link ServiceUnavailableError} (server fault)
 *  Returned with HTTP 503 when the service, or a required dependency (including
 * one it needs to handle the request safely), is temporarily unavailable. For
 * example, a create that
 * carries a `clientToken` fails closed with this error when the retry-safety
 * store cannot be reached, rather than risk running the create twice. Retry
 * the request (with the same `clientToken`) after a backoff.
 *
 * @throws {@link ControlPlaneServiceServiceException}
 * <p>Base exception class for all service exceptions from ControlPlaneService service.</p>
 *
 *
 * @example Refuse a raw SQL body over a fragment metric without the opt-in
 * ```javascript
 * // paid_with is stored as a fragment metric. A body with an expression and no fragment would make it a raw SQL metric, so without view=models it is refused and nothing changes.
 * const input = {
 *   dataSourceId: "warehouse-pg-01",
 *   description: "Orders paid with a given method.",
 *   expression: {
 *     dialects: [
 *       {
 *         dialect: "POSTGRESQL",
 *         expression: "SELECT COUNT(*) FROM public.orders"
 *       }
 *     ]
 *   },
 *   name: "paid_with",
 *   namespaceId: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
 *   sourceTable: "public.orders"
 * };
 * const command = new UpdateMetricCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* metadata only *\/ }
 * *\/
 * ```
 *
 * @example Update a metric's expression and description
 * ```javascript
 * //
 * const input = {
 *   dataSourceId: "warehouse-pg-01",
 *   defaultTimeGrain: "MONTH",
 *   description: "Sum of net revenue across all closed and shipped orders.",
 *   expression: {
 *     dialects: [
 *       {
 *         dialect: "POSTGRESQL",
 *         expression: "SELECT SUM(net_amount) FROM public.orders"
 *       },
 *       {
 *         dialect: "TRINO",
 *         expression: "SELECT SUM(net_amount) FROM public.orders"
 *       }
 *     ]
 *   },
 *   name: "total_revenue",
 *   namespaceId: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
 *   returnType: "decimal",
 *   sourceTable: "public.orders",
 *   unit: "USD"
 * };
 * const command = new UpdateMetricCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   metric: {
 *     dataSourceId: "warehouse-pg-01",
 *     defaultTimeGrain: "MONTH",
 *     definedBy: "user-01HZY8K3M4N5P6Q7R8S9T0V1W2",
 *     description: "Sum of net revenue across all closed and shipped orders.",
 *     effectiveFrom: "2026-07-23",
 *     expression: {
 *       dialects: [
 *         {
 *           dialect: "POSTGRESQL",
 *           expression: "SELECT SUM(net_amount) FROM public.orders"
 *         },
 *         {
 *           dialect: "TRINO",
 *           expression: "SELECT SUM(net_amount) FROM public.orders"
 *         }
 *       ]
 *     },
 *     metricId: "01HZY8K3M4N5P6Q7R8S9T0V1W2",
 *     name: "total_revenue",
 *     namespaceId: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
 *     returnType: "decimal",
 *     sourceTable: "public.orders",
 *     unit: "USD"
 *   },
 *   warnings:   []
 * }
 * *\/
 * ```
 *
 * @public
 */
export class UpdateMetricCommand extends $Command
  .classBuilder<
    UpdateMetricCommandInput,
    UpdateMetricCommandOutput,
    ControlPlaneServiceClientResolvedConfig,
    ServiceInputTypes,
    ServiceOutputTypes
  >()
  .ep(commonParams)
  .m(function (this: any, Command: any, cs: any, config: ControlPlaneServiceClientResolvedConfig, o: any) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
  })
  .s("ControlPlaneService", "UpdateMetric", {})
  .n("ControlPlaneServiceClient", "UpdateMetricCommand")
  .sc(UpdateMetric$)
  .build() {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateMetricInput;
      output: UpdateMetricOutput;
    };
    sdk: {
      input: UpdateMetricCommandInput;
      output: UpdateMetricCommandOutput;
    };
  };
}
