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
import type { GetStudioTermInput, GetStudioTermOutput } from "../models/models_0";
import { GetStudioTerm$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
export { $Command };
/**
 * @public
 *
 * The input for {@link GetStudioTermCommand}.
 */
export interface GetStudioTermCommandInput extends GetStudioTermInput {}
/**
 * @public
 *
 * The output of {@link GetStudioTermCommand}.
 */
export interface GetStudioTermCommandOutput extends GetStudioTermOutput, __MetadataBearer {}

/**
 * Read one class or property of the draft for the Inspector.
 *
 * Errors: 404 `ProposalNotFound`, `StudioDraftNotOpen`, or `TermNotFound` when `iri` is not a class or property of the draft. 422 `InvalidIri` when `iri` is not a valid IRI.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ControlPlaneServiceClient, GetStudioTermCommand } from "@coa/control-plane-client"; // ES Modules import
 * // const { ControlPlaneServiceClient, GetStudioTermCommand } = require("@coa/control-plane-client"); // CommonJS import
 * // import type { ControlPlaneServiceClientConfig } from "@coa/control-plane-client";
 * const config = {}; // type is ControlPlaneServiceClientConfig
 * const client = new ControlPlaneServiceClient(config);
 * const input = { // GetStudioTermInput
 *   namespaceId: "STRING_VALUE", // required
 *   proposalId: "STRING_VALUE", // required
 *   iri: "STRING_VALUE", // required
 * };
 * const command = new GetStudioTermCommand(input);
 * const response = await client.send(command);
 * // { // GetStudioTermOutput
 * //   iri: "STRING_VALUE", // required
 * //   kind: "class" || "objectProperty" || "datatypeProperty", // required
 * //   label: "STRING_VALUE", // required
 * //   labels: [ // StudioLabelList // required
 * //     { // StudioLabel
 * //       value: "STRING_VALUE", // required
 * //       lang: "STRING_VALUE",
 * //     },
 * //   ],
 * //   altLabels: [ // StudioStringList // required
 * //     "STRING_VALUE",
 * //   ],
 * //   comment: "STRING_VALUE", // required
 * //   editable: true || false, // required
 * //   parents: [ // StudioTermRefList
 * //     { // StudioTermRef
 * //       iri: "STRING_VALUE", // required
 * //       label: "STRING_VALUE", // required
 * //       declared: true || false, // required
 * //     },
 * //   ],
 * //   children: [
 * //     {
 * //       iri: "STRING_VALUE", // required
 * //       label: "STRING_VALUE", // required
 * //       declared: true || false, // required
 * //     },
 * //   ],
 * //   matches: [ // StudioMatchList
 * //     { // StudioMatch
 * //       target: "STRING_VALUE", // required
 * //       kind: "exact" || "close", // required
 * //     },
 * //   ],
 * //   properties: [ // StudioTermPropertyList
 * //     { // StudioTermProperty
 * //       iri: "STRING_VALUE", // required
 * //       label: "STRING_VALUE", // required
 * //       kind: "class" || "objectProperty" || "datatypeProperty", // required
 * //       direction: "STRING_VALUE", // required
 * //       other: "STRING_VALUE",
 * //       otherLabel: "STRING_VALUE",
 * //       otherDeclared: true || false, // required
 * //     },
 * //   ],
 * //   domain: [
 * //     {
 * //       iri: "STRING_VALUE", // required
 * //       label: "STRING_VALUE", // required
 * //       declared: true || false, // required
 * //     },
 * //   ],
 * //   range: [
 * //     {
 * //       iri: "STRING_VALUE", // required
 * //       label: "STRING_VALUE", // required
 * //       declared: true || false, // required
 * //     },
 * //   ],
 * //   mappings: [ // StudioMappingList // required
 * //     { // StudioMapping
 * //       triplesMap: "STRING_VALUE",
 * //       table: "STRING_VALUE",
 * //       column: "STRING_VALUE",
 * //       parentTriplesMap: "STRING_VALUE",
 * //     },
 * //   ],
 * //   structuredAnswered: true || false,
 * // };
 *
 * ```
 *
 * @param GetStudioTermCommandInput - {@link GetStudioTermCommandInput}
 * @returns {@link GetStudioTermCommandOutput}
 * @see {@link GetStudioTermCommandInput} for command's `input` shape.
 * @see {@link GetStudioTermCommandOutput} for command's `response` shape.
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
 * @example Read a class for the Inspector
 * ```javascript
 * //
 * const input = {
 *   iri: "http://coa.amazon.com/namespace/a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d/ontology/induced#Customer",
 *   namespaceId: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
 *   proposalId: "0f1e2d3c-4b5a-4968-8776-655443322110"
 * };
 * const command = new GetStudioTermCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   altLabels:   [],
 *   children:   [],
 *   comment: "A person or company that buys",
 *   editable: true,
 *   iri: "http://coa.amazon.com/namespace/a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d/ontology/induced#Customer",
 *   kind: "class",
 *   label: "Customer",
 *   labels: [
 *     {
 *       value: "Customer"
 *     }
 *   ],
 *   mappings: [
 *     {
 *       table: "customer",
 *       triplesMap: "http://coa.amazon.com/namespace/a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d/ontology/induced#TriplesMap_Customer"
 *     }
 *   ],
 *   matches: [
 *     {
 *       kind: "exact",
 *       target: "https://spec.edmcouncil.org/fibo/ontology/FND/AgentsAndPeople/Agents/Agent"
 *     }
 *   ],
 *   parents: [
 *     {
 *       declared: true,
 *       iri: "http://coa.amazon.com/namespace/a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d/ontology/induced#Party",
 *       label: "Party"
 *     },
 *     {
 *       declared: false,
 *       iri: "https://spec.edmcouncil.org/fibo/ontology/FND/AgentsAndPeople/Agents/Agent",
 *       label: "Agent"
 *     }
 *   ],
 *   properties: [
 *     {
 *       direction: "outgoing",
 *       iri: "http://coa.amazon.com/namespace/a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d/ontology/induced#customer_email",
 *       kind: "datatypeProperty",
 *       label: "email",
 *       other: "http://www.w3.org/2001/XMLSchema#string",
 *       otherDeclared: false,
 *       otherLabel: "string"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetStudioTermCommand extends $Command
  .classBuilder<
    GetStudioTermCommandInput,
    GetStudioTermCommandOutput,
    ControlPlaneServiceClientResolvedConfig,
    ServiceInputTypes,
    ServiceOutputTypes
  >()
  .ep(commonParams)
  .m(function (this: any, Command: any, cs: any, config: ControlPlaneServiceClientResolvedConfig, o: any) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
  })
  .s("ControlPlaneService", "GetStudioTerm", {})
  .n("ControlPlaneServiceClient", "GetStudioTermCommand")
  .sc(GetStudioTerm$)
  .build() {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetStudioTermInput;
      output: GetStudioTermOutput;
    };
    sdk: {
      input: GetStudioTermCommandInput;
      output: GetStudioTermCommandOutput;
    };
  };
}
