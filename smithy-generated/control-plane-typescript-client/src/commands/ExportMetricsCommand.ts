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
import type { ExportMetricsInput, ExportMetricsOutput } from "../models/models_0";
import { ExportMetrics$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
export { $Command };
/**
 * @public
 *
 * The input for {@link ExportMetricsCommand}.
 */
export interface ExportMetricsCommandInput extends ExportMetricsInput {}
/**
 * @public
 *
 * The output of {@link ExportMetricsCommand}.
 */
export interface ExportMetricsCommandOutput extends ExportMetricsOutput, __MetadataBearer {}

/**
 * Export selected metric definitions with their existing omission reports and delivery.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ControlPlaneServiceClient, ExportMetricsCommand } from "@coa/control-plane-client"; // ES Modules import
 * // const { ControlPlaneServiceClient, ExportMetricsCommand } = require("@coa/control-plane-client"); // CommonJS import
 * // import type { ControlPlaneServiceClientConfig } from "@coa/control-plane-client";
 * const config = {}; // type is ControlPlaneServiceClientConfig
 * const client = new ControlPlaneServiceClient(config);
 * const input = { // ExportMetricsInput
 *   namespaceId: "STRING_VALUE", // required
 *   documentFormat: "coa-native" || "ossie" || "metric-records" || "governed-documents" || "osi", // required
 *   format: "STRING_VALUE",
 *   serialization: "json" || "yaml",
 *   fragmentMetrics: true || false,
 *   kind: "dataset" || "relationship" || "entity" || "segment" || "metric",
 *   key: "STRING_VALUE",
 *   name: "STRING_VALUE",
 *   names: [ // MetricNameList
 *     "STRING_VALUE",
 *   ],
 *   dataSourceId: "STRING_VALUE",
 * };
 * const command = new ExportMetricsCommand(input);
 * const response = await client.send(command);
 * // { // ExportMetricsOutput
 * //   documentFormat: "coa-native" || "ossie" || "metric-records" || "governed-documents" || "osi", // required
 * //   content: "STRING_VALUE",
 * //   downloadUrl: "STRING_VALUE",
 * //   expiresIn: Number("int"),
 * //   conversions: [ // InterchangeReportList
 * //     { // InterchangeReportItem
 * //       object: "STRING_VALUE", // required
 * //       path: "STRING_VALUE", // required
 * //       reason: "STRING_VALUE", // required
 * //       message: "STRING_VALUE", // required
 * //     },
 * //   ],
 * //   losses: [
 * //     {
 * //       object: "STRING_VALUE", // required
 * //       path: "STRING_VALUE", // required
 * //       reason: "STRING_VALUE", // required
 * //       message: "STRING_VALUE", // required
 * //     },
 * //   ],
 * //   withheld: Number("int"),
 * // };
 *
 * ```
 *
 * @param ExportMetricsCommandInput - {@link ExportMetricsCommandInput}
 * @returns {@link ExportMetricsCommandOutput}
 * @see {@link ExportMetricsCommandInput} for command's `input` shape.
 * @see {@link ExportMetricsCommandOutput} for command's `response` shape.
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
 * @example Export graph-native definitions inline
 * ```javascript
 * //
 * const input = {
 *   documentFormat: "coa-native",
 *   format: "inline",
 *   namespaceId: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d"
 * };
 * const command = new ExportMetricsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   content: `{"documents": []}`,
 *   documentFormat: "coa-native",
 *   losses:   [],
 *   withheld: 0
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ExportMetricsCommand extends $Command
  .classBuilder<
    ExportMetricsCommandInput,
    ExportMetricsCommandOutput,
    ControlPlaneServiceClientResolvedConfig,
    ServiceInputTypes,
    ServiceOutputTypes
  >()
  .ep(commonParams)
  .m(function (this: any, Command: any, cs: any, config: ControlPlaneServiceClientResolvedConfig, o: any) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
  })
  .s("ControlPlaneService", "ExportMetrics", {})
  .n("ControlPlaneServiceClient", "ExportMetricsCommand")
  .sc(ExportMetrics$)
  .build() {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ExportMetricsInput;
      output: ExportMetricsOutput;
    };
    sdk: {
      input: ExportMetricsCommandInput;
      output: ExportMetricsCommandOutput;
    };
  };
}
