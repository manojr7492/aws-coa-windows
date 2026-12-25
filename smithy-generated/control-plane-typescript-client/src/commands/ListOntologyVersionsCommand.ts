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
import type { ListOntologyVersionsInput, ListOntologyVersionsOutput } from "../models/models_0";
import { ListOntologyVersions$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
export { $Command };
/**
 * @public
 *
 * The input for {@link ListOntologyVersionsCommand}.
 */
export interface ListOntologyVersionsCommandInput extends ListOntologyVersionsInput {}
/**
 * @public
 *
 * The output of {@link ListOntologyVersionsCommand}.
 */
export interface ListOntologyVersionsCommandOutput extends ListOntologyVersionsOutput, __MetadataBearer {}

/**
 * List the namespace's ontology versions, newest first, one page at a time.
 *
 * Keep paging until `nextToken` is absent. `activeVersion`, `latestDeployment`,
 * `servingDeployment` (the deployment that serving was left in) and
 * `resetAfterVersion` describe the namespace, not the page: every page
 * carries them, read at the time of that request.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ControlPlaneServiceClient, ListOntologyVersionsCommand } from "@coa/control-plane-client"; // ES Modules import
 * // const { ControlPlaneServiceClient, ListOntologyVersionsCommand } = require("@coa/control-plane-client"); // CommonJS import
 * // import type { ControlPlaneServiceClientConfig } from "@coa/control-plane-client";
 * const config = {}; // type is ControlPlaneServiceClientConfig
 * const client = new ControlPlaneServiceClient(config);
 * const input = { // ListOntologyVersionsInput
 *   namespaceId: "STRING_VALUE", // required
 *   nextToken: "STRING_VALUE",
 *   maxResults: Number("int"),
 * };
 * const command = new ListOntologyVersionsCommand(input);
 * const response = await client.send(command);
 * // { // ListOntologyVersionsOutput
 * //   nextToken: "STRING_VALUE",
 * //   versions: [ // OntologyVersionSummaryList // required
 * //     { // OntologyVersionSummary
 * //       version: Number("int"), // required
 * //       status: "PUBLISHING" || "PUBLISHED" || "PUBLISH_FAILED", // required
 * //       parentVersion: Number("int"),
 * //       ontologyId: "STRING_VALUE", // required
 * //       source: "STRING_VALUE", // required
 * //       sourceProposalId: "STRING_VALUE",
 * //       createdBy: "STRING_VALUE",
 * //       createdAt: "STRING_VALUE",
 * //       diffSummary: { // OntologyDiffSummary
 * //         classes: { // OntologyDiffCounts
 * //           added: Number("int"),
 * //           removed: Number("int"),
 * //           changed: Number("int"),
 * //         },
 * //         objectProperties: {
 * //           added: Number("int"),
 * //           removed: Number("int"),
 * //           changed: Number("int"),
 * //         },
 * //         datatypeProperties: {
 * //           added: Number("int"),
 * //           removed: Number("int"),
 * //           changed: Number("int"),
 * //         },
 * //       },
 * //       error: "STRING_VALUE",
 * //     },
 * //   ],
 * //   activeVersion: Number("int"),
 * //   latestDeployment: { // OntologyDeployment
 * //     deploymentId: "STRING_VALUE", // required
 * //     version: Number("int"), // required
 * //     status: "DEPLOYING" || "DEPLOYED" || "DEPLOY_FAILED", // required
 * //     partial: true || false, // required
 * //     progress: { // DeploymentProgress // required
 * //       "<keys>": "STRING_VALUE",
 * //     },
 * //     requestedBy: "STRING_VALUE",
 * //     error: "STRING_VALUE",
 * //     createdAt: "STRING_VALUE",
 * //     updatedAt: "STRING_VALUE",
 * //   },
 * //   servingDeployment: {
 * //     deploymentId: "STRING_VALUE", // required
 * //     version: Number("int"), // required
 * //     status: "DEPLOYING" || "DEPLOYED" || "DEPLOY_FAILED", // required
 * //     partial: true || false, // required
 * //     progress: { // required
 * //       "<keys>": "STRING_VALUE",
 * //     },
 * //     requestedBy: "STRING_VALUE",
 * //     error: "STRING_VALUE",
 * //     createdAt: "STRING_VALUE",
 * //     updatedAt: "STRING_VALUE",
 * //   },
 * //   resetAfterVersion: Number("int"),
 * //   servesUnversionedOntology: true || false,
 * // };
 *
 * ```
 *
 * @param ListOntologyVersionsCommandInput - {@link ListOntologyVersionsCommandInput}
 * @returns {@link ListOntologyVersionsCommandOutput}
 * @see {@link ListOntologyVersionsCommandInput} for command's `input` shape.
 * @see {@link ListOntologyVersionsCommandOutput} for command's `response` shape.
 * @see {@link ControlPlaneServiceClientResolvedConfig | config} for ControlPlaneServiceClient's `config` shape.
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
 * @example List versions with the one being served
 * ```javascript
 * //
 * const input = {
 *   namespaceId: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d"
 * };
 * const command = new ListOntologyVersionsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   activeVersion: 1,
 *   versions: [
 *     {
 *       createdAt: "2026-10-14T09:00:00+00:00",
 *       createdBy: "alice@example.com",
 *       diffSummary: {
 *         classes: {
 *           added: 3,
 *           changed: 2,
 *           removed: 1
 *         }
 *       },
 *       ontologyId: "http://coa/namespace/sales/ontology/induced#",
 *       parentVersion: 1,
 *       source: "PROPOSAL",
 *       sourceProposalId: "7c2e9a1b-4d6f-4b8a-9e3c-1f0a2b5d7c9e",
 *       status: "PUBLISHED",
 *       version: 2
 *     },
 *     {
 *       createdAt: "2026-10-01T09:00:00+00:00",
 *       createdBy: "system",
 *       ontologyId: "http://coa/namespace/sales/ontology/induced#",
 *       source: "BOOTSTRAP",
 *       status: "PUBLISHED",
 *       version: 1
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @example A namespace that serves an ontology accepted before it had versions
 * ```javascript
 * //
 * const input = {
 *   namespaceId: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d"
 * };
 * const command = new ListOntologyVersionsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   servesUnversionedOntology: true,
 *   versions:   []
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListOntologyVersionsCommand extends $Command
  .classBuilder<
    ListOntologyVersionsCommandInput,
    ListOntologyVersionsCommandOutput,
    ControlPlaneServiceClientResolvedConfig,
    ServiceInputTypes,
    ServiceOutputTypes
  >()
  .ep(commonParams)
  .m(function (this: any, Command: any, cs: any, config: ControlPlaneServiceClientResolvedConfig, o: any) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
  })
  .s("ControlPlaneService", "ListOntologyVersions", {})
  .n("ControlPlaneServiceClient", "ListOntologyVersionsCommand")
  .sc(ListOntologyVersions$)
  .build() {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListOntologyVersionsInput;
      output: ListOntologyVersionsOutput;
    };
    sdk: {
      input: ListOntologyVersionsCommandInput;
      output: ListOntologyVersionsCommandOutput;
    };
  };
}
