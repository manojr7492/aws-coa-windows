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
import type { GetEvaluateCatalogInput, GetEvaluateCatalogOutput } from "../models/models_0";
import { GetEvaluateCatalog$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
export { $Command };
/**
 * @public
 *
 * The input for {@link GetEvaluateCatalogCommand}.
 */
export interface GetEvaluateCatalogCommandInput extends GetEvaluateCatalogInput {}
/**
 * @public
 *
 * The output of {@link GetEvaluateCatalogCommand}.
 */
export interface GetEvaluateCatalogCommandOutput extends GetEvaluateCatalogOutput, __MetadataBearer {}

/**
 * What the Evaluate page offers for a namespace, read from the governed store: each entity with
 * the dimensions a member count may group by, and the stored segments and metrics.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ControlPlaneServiceClient, GetEvaluateCatalogCommand } from "@coa/control-plane-client"; // ES Modules import
 * // const { ControlPlaneServiceClient, GetEvaluateCatalogCommand } = require("@coa/control-plane-client"); // CommonJS import
 * // import type { ControlPlaneServiceClientConfig } from "@coa/control-plane-client";
 * const config = {}; // type is ControlPlaneServiceClientConfig
 * const client = new ControlPlaneServiceClient(config);
 * const input = { // GetEvaluateCatalogInput
 *   namespaceId: "STRING_VALUE", // required
 * };
 * const command = new GetEvaluateCatalogCommand(input);
 * const response = await client.send(command);
 * // { // GetEvaluateCatalogOutput
 * //   entities: [ // EvaluateCatalogEntityList // required
 * //     { // EvaluateCatalogEntity
 * //       entityId: "STRING_VALUE", // required
 * //       name: "STRING_VALUE", // required
 * //       dimensions: [ // EvaluateCatalogDimensionList // required
 * //         "STRING_VALUE",
 * //       ],
 * //       identity: "DOCUMENT_VALUE",
 * //       matching: "DOCUMENT_VALUE",
 * //     },
 * //   ],
 * //   segments: [ // DocumentList // required
 * //     "DOCUMENT_VALUE",
 * //   ],
 * //   metrics: [ // required
 * //     "DOCUMENT_VALUE",
 * //   ],
 * //   datasets: [
 * //     "DOCUMENT_VALUE",
 * //   ],
 * //   relationships: [
 * //     "DOCUMENT_VALUE",
 * //   ],
 * //   metricFilterFields: [ // EvaluateCatalogFilterFieldList
 * //     { // EvaluateCatalogFilterField
 * //       metricId: "STRING_VALUE", // required
 * //       entityId: "STRING_VALUE", // required
 * //       field: "STRING_VALUE", // required
 * //       entityClass: "STRING_VALUE", // required
 * //     },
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
 * @param GetEvaluateCatalogCommandInput - {@link GetEvaluateCatalogCommandInput}
 * @returns {@link GetEvaluateCatalogCommandOutput}
 * @see {@link GetEvaluateCatalogCommandInput} for command's `input` shape.
 * @see {@link GetEvaluateCatalogCommandOutput} for command's `response` shape.
 * @see {@link ControlPlaneServiceClientResolvedConfig | config} for ControlPlaneServiceClient's `config` shape.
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
 * @throws {@link ValidationError} (client fault)
 *  Standard error structure. The metric operations, and any operation whose error body carries `code`, answer with
 * `X-Amzn-ErrorType` naming the shape, which a restJson1 client reads before a body `code` member: the client raises
 * the modelled type, and `code` stays the reason.
 *
 * @throws {@link InternalServerError} (server fault)
 *  Returned with HTTP 500 when the service fails unexpectedly. The message is a
 * fixed, generic description; the underlying cause is logged, never returned.
 *
 * @throws {@link ControlPlaneServiceServiceException}
 * <p>Base exception class for all service exceptions from ControlPlaneService service.</p>
 *
 *
 * @example Read what the Evaluate page offers
 * ```javascript
 * //
 * const input = {
 *   namespaceId: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d"
 * };
 * const command = new GetEvaluateCatalogCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   entities: [
 *     {
 *       dimensions: [
 *         "housemates.dma"
 *       ],
 *       entityId: "01HZY8K3M4N5P6Q7R8S9T0V1W5",
 *       name: "housemate"
 *     }
 *   ],
 *   metrics:   [],
 *   segments: [
 *     {
 *       name: "appAffinity",
 *       segmentId: "01HZY8K3M4N5P6Q7R8S9T0V1W3"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetEvaluateCatalogCommand extends $Command
  .classBuilder<
    GetEvaluateCatalogCommandInput,
    GetEvaluateCatalogCommandOutput,
    ControlPlaneServiceClientResolvedConfig,
    ServiceInputTypes,
    ServiceOutputTypes
  >()
  .ep(commonParams)
  .m(function (this: any, Command: any, cs: any, config: ControlPlaneServiceClientResolvedConfig, o: any) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
  })
  .s("ControlPlaneService", "GetEvaluateCatalog", {})
  .n("ControlPlaneServiceClient", "GetEvaluateCatalogCommand")
  .sc(GetEvaluateCatalog$)
  .build() {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetEvaluateCatalogInput;
      output: GetEvaluateCatalogOutput;
    };
    sdk: {
      input: GetEvaluateCatalogCommandInput;
      output: GetEvaluateCatalogCommandOutput;
    };
  };
}
