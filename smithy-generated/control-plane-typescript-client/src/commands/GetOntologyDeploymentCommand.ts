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
import type { GetOntologyDeploymentInput, OntologyDeployment } from "../models/models_0";
import { GetOntologyDeployment$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
export { $Command };
/**
 * @public
 *
 * The input for {@link GetOntologyDeploymentCommand}.
 */
export interface GetOntologyDeploymentCommandInput extends GetOntologyDeploymentInput {}
/**
 * @public
 *
 * The output of {@link GetOntologyDeploymentCommand}.
 */
export interface GetOntologyDeploymentCommandOutput extends OntologyDeployment, __MetadataBearer {}

/**
 * Get a deployment's status and per-step progress.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ControlPlaneServiceClient, GetOntologyDeploymentCommand } from "@coa/control-plane-client"; // ES Modules import
 * // const { ControlPlaneServiceClient, GetOntologyDeploymentCommand } = require("@coa/control-plane-client"); // CommonJS import
 * // import type { ControlPlaneServiceClientConfig } from "@coa/control-plane-client";
 * const config = {}; // type is ControlPlaneServiceClientConfig
 * const client = new ControlPlaneServiceClient(config);
 * const input = { // GetOntologyDeploymentInput
 *   namespaceId: "STRING_VALUE", // required
 *   deploymentId: "STRING_VALUE", // required
 * };
 * const command = new GetOntologyDeploymentCommand(input);
 * const response = await client.send(command);
 * // { // OntologyDeployment
 * //   deploymentId: "STRING_VALUE", // required
 * //   version: Number("int"), // required
 * //   status: "DEPLOYING" || "DEPLOYED" || "DEPLOY_FAILED", // required
 * //   partial: true || false, // required
 * //   progress: { // DeploymentProgress // required
 * //     "<keys>": "STRING_VALUE",
 * //   },
 * //   requestedBy: "STRING_VALUE",
 * //   error: "STRING_VALUE",
 * //   createdAt: "STRING_VALUE",
 * //   updatedAt: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param GetOntologyDeploymentCommandInput - {@link GetOntologyDeploymentCommandInput}
 * @returns {@link GetOntologyDeploymentCommandOutput}
 * @see {@link GetOntologyDeploymentCommandInput} for command's `input` shape.
 * @see {@link GetOntologyDeploymentCommandOutput} for command's `response` shape.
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
 * @example Poll a running deployment
 * ```javascript
 * //
 * const input = {
 *   deploymentId: "20261014T090500Z-1a2b3c4d",
 *   namespaceId: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d"
 * };
 * const command = new GetOntologyDeploymentCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   createdAt: "2026-10-14T09:05:00+00:00",
 *   deploymentId: "20261014T090500Z-1a2b3c4d",
 *   partial: false,
 *   progress: {
 *     stage: "done",
 *     swap: "done"
 *   },
 *   requestedBy: "alice@example.com",
 *   status: "DEPLOYING",
 *   updatedAt: "2026-10-14T09:05:20+00:00",
 *   version: 2
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetOntologyDeploymentCommand extends $Command
  .classBuilder<
    GetOntologyDeploymentCommandInput,
    GetOntologyDeploymentCommandOutput,
    ControlPlaneServiceClientResolvedConfig,
    ServiceInputTypes,
    ServiceOutputTypes
  >()
  .ep(commonParams)
  .m(function (this: any, Command: any, cs: any, config: ControlPlaneServiceClientResolvedConfig, o: any) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
  })
  .s("ControlPlaneService", "GetOntologyDeployment", {})
  .n("ControlPlaneServiceClient", "GetOntologyDeploymentCommand")
  .sc(GetOntologyDeployment$)
  .build() {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetOntologyDeploymentInput;
      output: OntologyDeployment;
    };
    sdk: {
      input: GetOntologyDeploymentCommandInput;
      output: GetOntologyDeploymentCommandOutput;
    };
  };
}
