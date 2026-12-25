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
import type { GetOntologyVersionInput, GetOntologyVersionOutput } from "../models/models_0";
import { GetOntologyVersion$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
export { $Command };
/**
 * @public
 *
 * The input for {@link GetOntologyVersionCommand}.
 */
export interface GetOntologyVersionCommandInput extends GetOntologyVersionInput {}
/**
 * @public
 *
 * The output of {@link GetOntologyVersionCommand}.
 */
export interface GetOntologyVersionCommandOutput extends GetOntologyVersionOutput, __MetadataBearer {}

/**
 * Get one ontology version: manifest, diff, download links and the governed metrics deploying it would break,
 * and with `checkCatalog` the tables and columns its mapping reads that the approved source catalog does not have.
 * A version that is not PUBLISHED has no snapshot, so its `manifest`, `diff`, `downloadUrls` and
 * `breakingMetrics` are empty. Returns 409 when a published version's snapshot is damaged or incomplete.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ControlPlaneServiceClient, GetOntologyVersionCommand } from "@coa/control-plane-client"; // ES Modules import
 * // const { ControlPlaneServiceClient, GetOntologyVersionCommand } = require("@coa/control-plane-client"); // CommonJS import
 * // import type { ControlPlaneServiceClientConfig } from "@coa/control-plane-client";
 * const config = {}; // type is ControlPlaneServiceClientConfig
 * const client = new ControlPlaneServiceClient(config);
 * const input = { // GetOntologyVersionInput
 *   namespaceId: "STRING_VALUE", // required
 *   version: Number("int"), // required
 *   checkCatalog: true || false,
 * };
 * const command = new GetOntologyVersionCommand(input);
 * const response = await client.send(command);
 * // { // GetOntologyVersionOutput
 * //   version: { // OntologyVersionSummary
 * //     version: Number("int"), // required
 * //     status: "PUBLISHING" || "PUBLISHED" || "PUBLISH_FAILED", // required
 * //     parentVersion: Number("int"),
 * //     ontologyId: "STRING_VALUE", // required
 * //     source: "STRING_VALUE", // required
 * //     sourceProposalId: "STRING_VALUE",
 * //     createdBy: "STRING_VALUE",
 * //     createdAt: "STRING_VALUE",
 * //     diffSummary: { // OntologyDiffSummary
 * //       classes: { // OntologyDiffCounts
 * //         added: Number("int"),
 * //         removed: Number("int"),
 * //         changed: Number("int"),
 * //       },
 * //       objectProperties: {
 * //         added: Number("int"),
 * //         removed: Number("int"),
 * //         changed: Number("int"),
 * //       },
 * //       datatypeProperties: {
 * //         added: Number("int"),
 * //         removed: Number("int"),
 * //         changed: Number("int"),
 * //       },
 * //     },
 * //     error: "STRING_VALUE",
 * //   },
 * //   manifest: "DOCUMENT_VALUE", // required
 * //   diff: "DOCUMENT_VALUE", // required
 * //   downloadUrls: { // SnapshotDownloadUrls // required
 * //     "<keys>": "STRING_VALUE",
 * //   },
 * //   breakingMetrics: [ // BreakingMetricList // required
 * //     { // BreakingMetric
 * //       metricId: "STRING_VALUE", // required
 * //       name: "STRING_VALUE", // required
 * //       missingClassIri: "STRING_VALUE", // required
 * //     },
 * //   ],
 * //   breakingMetricsHidden: true || false,
 * //   catalogGaps: { // CatalogGaps
 * //     missingTables: [ // StringList // required
 * //       "STRING_VALUE",
 * //     ],
 * //     missingColumns: [ // MissingMappedColumnList // required
 * //       { // MissingMappedColumn
 * //         table: "STRING_VALUE", // required
 * //         column: "STRING_VALUE", // required
 * //         iris: [ // required
 * //           "STRING_VALUE",
 * //         ],
 * //       },
 * //     ],
 * //     error: "STRING_VALUE",
 * //     errorCode: "STRING_VALUE",
 * //   },
 * // };
 *
 * ```
 *
 * @param GetOntologyVersionCommandInput - {@link GetOntologyVersionCommandInput}
 * @returns {@link GetOntologyVersionCommandOutput}
 * @see {@link GetOntologyVersionCommandInput} for command's `input` shape.
 * @see {@link GetOntologyVersionCommandOutput} for command's `response` shape.
 * @see {@link ControlPlaneServiceClientResolvedConfig | config} for ControlPlaneServiceClient's `config` shape.
 *
 * @throws {@link NotFoundError} (client fault)
 *  Returned with HTTP 404 when the requested resource does not exist.
 *
 * @throws {@link ConflictError} (client fault)
 *  Returned with HTTP 409 when a request conflicts with the current state of the resource, such as a duplicate.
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
 * @example Inspect a version before deploying it
 * ```javascript
 * //
 * const input = {
 *   namespaceId: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
 *   version: 2
 * };
 * const command = new GetOntologyVersionCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   breakingMetrics: [
 *     {
 *       metricId: "monthly_revenue",
 *       missingClassIri: "http://coa/namespace/sales/ontology/induced#Order",
 *       name: "monthly_revenue"
 *     }
 *   ],
 *   diff: {
 *     classes: {
 *       added: [
 *         "http://coa/namespace/sales/ontology/induced#Invoice"
 *       ],
 *       changed:       [],
 *       removed:       []
 *     }
 *   },
 *   downloadUrls: {
 *     ontology.ttl: "https://s3.amazonaws.com/presigned-get"
 *   },
 *   manifest: {
 *     formatVersion: 1,
 *     sourceProposals: [
 *       "7c2e9a1b-4d6f-4b8a-9e3c-1f0a2b5d7c9e"
 *     ],
 *     version: 2
 *   },
 *   version: {
 *     ontologyId: "http://coa/namespace/sales/ontology/induced#",
 *     parentVersion: 1,
 *     source: "PROPOSAL",
 *     status: "PUBLISHED",
 *     version: 2
 *   }
 * }
 * *\/
 * ```
 *
 * @example Compare a version with the source catalog before rolling back to it
 * ```javascript
 * //
 * const input = {
 *   checkCatalog: true,
 *   namespaceId: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
 *   version: 1
 * };
 * const command = new GetOntologyVersionCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   breakingMetrics:   [],
 *   catalogGaps: {
 *     missingColumns: [
 *       {
 *         column: "home_state",
 *         iris: [
 *           "http://coa/namespace/sales/ontology/induced#customer_homeState"
 *         ],
 *         table: "customer"
 *       }
 *     ],
 *     missingTables:     []
 *   },
 *   diff: {
 *     classes: {
 *       added: [
 *         "http://coa/namespace/sales/ontology/induced#Customer"
 *       ],
 *       changed:       [],
 *       removed:       []
 *     }
 *   },
 *   downloadUrls: {
 *     ontology.ttl: "https://s3.amazonaws.com/presigned-get"
 *   },
 *   manifest: {
 *     formatVersion: 1,
 *     sourceProposals: [
 *       "5b1d8f2a-3c4e-4d6f-8a9b-0c1d2e3f4a5b"
 *     ],
 *     version: 1
 *   },
 *   version: {
 *     ontologyId: "http://coa/namespace/sales/ontology/induced#",
 *     source: "PROPOSAL",
 *     status: "PUBLISHED",
 *     version: 1
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetOntologyVersionCommand extends $Command
  .classBuilder<
    GetOntologyVersionCommandInput,
    GetOntologyVersionCommandOutput,
    ControlPlaneServiceClientResolvedConfig,
    ServiceInputTypes,
    ServiceOutputTypes
  >()
  .ep(commonParams)
  .m(function (this: any, Command: any, cs: any, config: ControlPlaneServiceClientResolvedConfig, o: any) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
  })
  .s("ControlPlaneService", "GetOntologyVersion", {})
  .n("ControlPlaneServiceClient", "GetOntologyVersionCommand")
  .sc(GetOntologyVersion$)
  .build() {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetOntologyVersionInput;
      output: GetOntologyVersionOutput;
    };
    sdk: {
      input: GetOntologyVersionCommandInput;
      output: GetOntologyVersionCommandOutput;
    };
  };
}
