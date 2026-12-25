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
import type { GetStudioAcceptPreviewInput, GetStudioAcceptPreviewOutput } from "../models/models_0";
import { GetStudioAcceptPreview$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
export { $Command };
/**
 * @public
 *
 * The input for {@link GetStudioAcceptPreviewCommand}.
 */
export interface GetStudioAcceptPreviewCommandInput extends GetStudioAcceptPreviewInput {}
/**
 * @public
 *
 * The output of {@link GetStudioAcceptPreviewCommand}.
 */
export interface GetStudioAcceptPreviewCommandOutput extends GetStudioAcceptPreviewOutput, __MetadataBearer {}

/**
 * What accepting the current revision would publish: the diff with the base version, renames and merges, the governed metrics it breaks, and what structured queries cannot answer among the terms it adds or changes, the classes the base version answers and the draft does not, and the attributes and relationships the base version maps and the draft does not. Accept itself is `AcceptProposal` with this `revision` as `expectedRevision`.
 *
 * Errors: 404 `ProposalNotFound` or `StudioDraftNotOpen`.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ControlPlaneServiceClient, GetStudioAcceptPreviewCommand } from "@coa/control-plane-client"; // ES Modules import
 * // const { ControlPlaneServiceClient, GetStudioAcceptPreviewCommand } = require("@coa/control-plane-client"); // CommonJS import
 * // import type { ControlPlaneServiceClientConfig } from "@coa/control-plane-client";
 * const config = {}; // type is ControlPlaneServiceClientConfig
 * const client = new ControlPlaneServiceClient(config);
 * const input = { // GetStudioAcceptPreviewInput
 *   namespaceId: "STRING_VALUE", // required
 *   proposalId: "STRING_VALUE", // required
 * };
 * const command = new GetStudioAcceptPreviewCommand(input);
 * const response = await client.send(command);
 * // { // GetStudioAcceptPreviewOutput
 * //   revision: Number("int"), // required
 * //   baseVersion: Number("int"),
 * //   headVersion: Number("int"),
 * //   rebaseRequired: true || false, // required
 * //   diff: "DOCUMENT_VALUE", // required
 * //   renamed: [ // StudioRenameList // required
 * //     { // StudioRename
 * //       fromIri: "STRING_VALUE", // required
 * //       toIri: "STRING_VALUE", // required
 * //       kind: "renamed" || "merged", // required
 * //     },
 * //   ],
 * //   breakingMetrics: [ // BreakingMetricList // required
 * //     { // BreakingMetric
 * //       metricId: "STRING_VALUE", // required
 * //       name: "STRING_VALUE", // required
 * //       missingClassIri: "STRING_VALUE", // required
 * //     },
 * //   ],
 * //   breakingMetricsHidden: true || false,
 * //   breakingMetricsErrorCode: "STRING_VALUE",
 * //   breakingMetricsError: "STRING_VALUE",
 * //   structured: { // StudioStructuredCheck
 * //     unmappedClasses: { // StudioStructuredGroup
 * //       count: Number("int"), // required
 * //       terms: [ // StudioStructuredTermList // required
 * //         { // StudioStructuredTerm
 * //           iri: "STRING_VALUE", // required
 * //           label: "STRING_VALUE", // required
 * //           domainIri: "STRING_VALUE",
 * //           physicalName: "STRING_VALUE",
 * //           tables: [ // StudioStringList
 * //             "STRING_VALUE",
 * //           ],
 * //         },
 * //       ],
 * //     },
 * //     unmappedProperties: {
 * //       count: Number("int"), // required
 * //       terms: [ // required
 * //         {
 * //           iri: "STRING_VALUE", // required
 * //           label: "STRING_VALUE", // required
 * //           domainIri: "STRING_VALUE",
 * //           physicalName: "STRING_VALUE",
 * //           tables: [
 * //             "STRING_VALUE",
 * //           ],
 * //         },
 * //       ],
 * //     },
 * //     labelDiffers: {
 * //       count: Number("int"), // required
 * //       terms: [ // required
 * //         {
 * //           iri: "STRING_VALUE", // required
 * //           label: "STRING_VALUE", // required
 * //           domainIri: "STRING_VALUE",
 * //           physicalName: "STRING_VALUE",
 * //           tables: [
 * //             "STRING_VALUE",
 * //           ],
 * //         },
 * //       ],
 * //     },
 * //     multiTableClasses: {
 * //       count: Number("int"), // required
 * //       terms: [ // required
 * //         {
 * //           iri: "STRING_VALUE", // required
 * //           label: "STRING_VALUE", // required
 * //           domainIri: "STRING_VALUE",
 * //           physicalName: "STRING_VALUE",
 * //           tables: [
 * //             "STRING_VALUE",
 * //           ],
 * //         },
 * //       ],
 * //     },
 * //     removedMappedClasses: {
 * //       count: Number("int"), // required
 * //       terms: [ // required
 * //         {
 * //           iri: "STRING_VALUE", // required
 * //           label: "STRING_VALUE", // required
 * //           domainIri: "STRING_VALUE",
 * //           physicalName: "STRING_VALUE",
 * //           tables: [
 * //             "STRING_VALUE",
 * //           ],
 * //         },
 * //       ],
 * //     },
 * //     removedMappedProperties: "<StudioStructuredGroup>", // required
 * //     mapsNoTable: true || false, // required
 * //     error: "STRING_VALUE",
 * //     errorCode: "STRING_VALUE",
 * //   },
 * //   questions: { // StudioQuestionCoverage
 * //     total: Number("int"), // required
 * //     answerable: Number("int"), // required
 * //     expressible: Number("int"), // required
 * //     notExpressible: Number("int"), // required
 * //     unchecked: Number("int"), // required
 * //   },
 * // };
 *
 * ```
 *
 * @param GetStudioAcceptPreviewCommandInput - {@link GetStudioAcceptPreviewCommandInput}
 * @returns {@link GetStudioAcceptPreviewCommandOutput}
 * @see {@link GetStudioAcceptPreviewCommandInput} for command's `input` shape.
 * @see {@link GetStudioAcceptPreviewCommandOutput} for command's `response` shape.
 * @see {@link ControlPlaneServiceClientResolvedConfig | config} for ControlPlaneServiceClient's `config` shape.
 *
 * @throws {@link NotFoundError} (client fault)
 *  Returned with HTTP 404 when the requested resource does not exist.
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
 * @example Preview what accepting the draft publishes
 * ```javascript
 * //
 * const input = {
 *   namespaceId: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
 *   proposalId: "0f1e2d3c-4b5a-4968-8776-655443322110"
 * };
 * const command = new GetStudioAcceptPreviewCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   baseVersion: 3,
 *   breakingMetrics: [
 *     {
 *       metricId: "legacy_revenue",
 *       missingClassIri: "http://coa.amazon.com/namespace/a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d/ontology/induced#Legacy",
 *       name: "Legacy revenue"
 *     }
 *   ],
 *   diff: {
 *     classes: {
 *       added:       [],
 *       changed:       [],
 *       removed: [
 *         "http://coa.amazon.com/namespace/a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d/ontology/induced#Legacy"
 *       ]
 *     },
 *     datatypeProperties: {
 *       added:       [],
 *       changed:       [],
 *       removed:       []
 *     },
 *     objectProperties: {
 *       added:       [],
 *       changed:       [],
 *       removed:       []
 *     }
 *   },
 *   headVersion: 3,
 *   questions: {
 *     answerable: 0,
 *     expressible: 2,
 *     notExpressible: 0,
 *     total: 3,
 *     unchecked: 1
 *   },
 *   rebaseRequired: false,
 *   renamed:   [],
 *   revision: 8,
 *   structured: {
 *     labelDiffers: {
 *       count: 0,
 *       terms:       []
 *     },
 *     mapsNoTable: false,
 *     multiTableClasses: {
 *       count: 0,
 *       terms:       []
 *     },
 *     removedMappedClasses: {
 *       count: 0,
 *       terms:       []
 *     },
 *     removedMappedProperties: {
 *       count: 0,
 *       terms:       []
 *     },
 *     unmappedClasses: {
 *       count: 0,
 *       terms:       []
 *     },
 *     unmappedProperties: {
 *       count: 0,
 *       terms:       []
 *     }
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetStudioAcceptPreviewCommand extends $Command
  .classBuilder<
    GetStudioAcceptPreviewCommandInput,
    GetStudioAcceptPreviewCommandOutput,
    ControlPlaneServiceClientResolvedConfig,
    ServiceInputTypes,
    ServiceOutputTypes
  >()
  .ep(commonParams)
  .m(function (this: any, Command: any, cs: any, config: ControlPlaneServiceClientResolvedConfig, o: any) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
  })
  .s("ControlPlaneService", "GetStudioAcceptPreview", {})
  .n("ControlPlaneServiceClient", "GetStudioAcceptPreviewCommand")
  .sc(GetStudioAcceptPreview$)
  .build() {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetStudioAcceptPreviewInput;
      output: GetStudioAcceptPreviewOutput;
    };
    sdk: {
      input: GetStudioAcceptPreviewCommandInput;
      output: GetStudioAcceptPreviewCommandOutput;
    };
  };
}
