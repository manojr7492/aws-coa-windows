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
import type { GetStudioGraphInput, GetStudioGraphOutput } from "../models/models_0";
import { GetStudioGraph$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
export { $Command };
/**
 * @public
 *
 * The input for {@link GetStudioGraphCommand}.
 */
export interface GetStudioGraphCommandInput extends GetStudioGraphInput {}
/**
 * @public
 *
 * The output of {@link GetStudioGraphCommand}.
 */
export interface GetStudioGraphCommandOutput extends GetStudioGraphOutput, __MetadataBearer {}

/**
 * Read the class graph of the draft: every class up to 150, else (or with `focus`) one class and its neighbours up to two hops, at most 150.
 *
 * Errors: 404 `ProposalNotFound`, `StudioDraftNotOpen`, or `TermNotFound` when `focus` is not a class of the draft. 422 `InvalidIri` when `focus` is not a valid IRI.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ControlPlaneServiceClient, GetStudioGraphCommand } from "@coa/control-plane-client"; // ES Modules import
 * // const { ControlPlaneServiceClient, GetStudioGraphCommand } = require("@coa/control-plane-client"); // CommonJS import
 * // import type { ControlPlaneServiceClientConfig } from "@coa/control-plane-client";
 * const config = {}; // type is ControlPlaneServiceClientConfig
 * const client = new ControlPlaneServiceClient(config);
 * const input = { // GetStudioGraphInput
 *   namespaceId: "STRING_VALUE", // required
 *   proposalId: "STRING_VALUE", // required
 *   focus: "STRING_VALUE",
 * };
 * const command = new GetStudioGraphCommand(input);
 * const response = await client.send(command);
 * // { // GetStudioGraphOutput
 * //   revision: Number("int"), // required
 * //   mode: "full" || "focus", // required
 * //   focus: "STRING_VALUE",
 * //   totalClasses: Number("int"), // required
 * //   truncated: true || false, // required
 * //   nodes: [ // StudioGraphNodeList // required
 * //     { // StudioGraphNode
 * //       iri: "STRING_VALUE", // required
 * //       label: "STRING_VALUE", // required
 * //       grounded: true || false, // required
 * //       editable: true || false, // required
 * //       attributes: [ // StudioAttributeList // required
 * //         { // StudioAttribute
 * //           iri: "STRING_VALUE", // required
 * //           label: "STRING_VALUE", // required
 * //           range: "STRING_VALUE",
 * //         },
 * //       ],
 * //       attributeCount: Number("int"), // required
 * //     },
 * //   ],
 * //   edges: [ // StudioGraphEdgeList // required
 * //     { // StudioGraphEdge
 * //       id: "STRING_VALUE", // required
 * //       kind: "subClassOf" || "objectProperty", // required
 * //       source: "STRING_VALUE", // required
 * //       target: "STRING_VALUE", // required
 * //       iri: "STRING_VALUE",
 * //       label: "STRING_VALUE",
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param GetStudioGraphCommandInput - {@link GetStudioGraphCommandInput}
 * @returns {@link GetStudioGraphCommandOutput}
 * @see {@link GetStudioGraphCommandInput} for command's `input` shape.
 * @see {@link GetStudioGraphCommandOutput} for command's `response` shape.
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
 * @example Read the graph
 * ```javascript
 * //
 * const input = {
 *   namespaceId: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
 *   proposalId: "0f1e2d3c-4b5a-4968-8776-655443322110"
 * };
 * const command = new GetStudioGraphCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   edges:   [],
 *   mode: "full",
 *   nodes: [
 *     {
 *       attributeCount: 1,
 *       attributes: [
 *         {
 *           iri: "http://coa.amazon.com/namespace/a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d/ontology/induced#customer_email",
 *           label: "email",
 *           range: "http://www.w3.org/2001/XMLSchema#string"
 *         }
 *       ],
 *       editable: true,
 *       grounded: true,
 *       iri: "http://coa.amazon.com/namespace/a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d/ontology/induced#Customer",
 *       label: "Customer"
 *     },
 *     {
 *       attributeCount: 0,
 *       attributes:       [],
 *       editable: true,
 *       grounded: false,
 *       iri: "http://coa.amazon.com/namespace/a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d/ontology/induced#Shipment",
 *       label: "Shipment"
 *     }
 *   ],
 *   revision: 7,
 *   totalClasses: 2,
 *   truncated: false
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetStudioGraphCommand extends $Command
  .classBuilder<
    GetStudioGraphCommandInput,
    GetStudioGraphCommandOutput,
    ControlPlaneServiceClientResolvedConfig,
    ServiceInputTypes,
    ServiceOutputTypes
  >()
  .ep(commonParams)
  .m(function (this: any, Command: any, cs: any, config: ControlPlaneServiceClientResolvedConfig, o: any) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
  })
  .s("ControlPlaneService", "GetStudioGraph", {})
  .n("ControlPlaneServiceClient", "GetStudioGraphCommand")
  .sc(GetStudioGraph$)
  .build() {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetStudioGraphInput;
      output: GetStudioGraphOutput;
    };
    sdk: {
      input: GetStudioGraphCommandInput;
      output: GetStudioGraphCommandOutput;
    };
  };
}
