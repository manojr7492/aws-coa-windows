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
import type { DeployOntologyVersionInput, DeployOntologyVersionOutput } from "../models/models_0";
import { DeployOntologyVersion$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
export { $Command };
/**
 * @public
 *
 * The input for {@link DeployOntologyVersionCommand}.
 */
export interface DeployOntologyVersionCommandInput extends DeployOntologyVersionInput {}
/**
 * @public
 *
 * The output of {@link DeployOntologyVersionCommand}.
 */
export interface DeployOntologyVersionCommandOutput extends DeployOntologyVersionOutput, __MetadataBearer {}

/**
 * Deploy, or roll back to, an ontology version. Returns 202; poll `GetOntologyDeployment`.
 * Returns 409 when the version is not published, another deployment is running, the version
 * belongs to a deleted ontology (at or below `resetAfterVersion`), its ontology is a foundational,
 * uploaded or user-created ontology or the governed metrics graph (the deploy would replace it),
 * its mapping maps a class an uploaded ontology binds to a graph source (a class is answered by
 * exactly one backend), its mapping holds an `rr:sqlQuery` view or an `rr:tableName` that is not
 * a SQL identifier path, its `vkg/schema.sql` holds a statement the schema generator does not
 * write, or governed metrics would break and were not acknowledged. Returns 503
 * when the knowledge graph cannot be read to check the classes bound to graph sources; retry the
 * request.
 *
 * The deploy does not compare the version's mapping with the source catalog: `GetOntologyVersion`
 * with `checkCatalog` lists the mapped tables and columns the catalog does not have, whose queries
 * fail once the version is active.
 *
 * Takes no `clientToken`: a repeat while the first deployment runs is a 409, and deploying
 * the version that is already active again converges on the same served state.
 *
 * A refusal for governed metrics has the body of a `BreakingMetricsConflictError`,
 * `\{"detail": \{"message", "breakingMetrics"\}\}`: deploy again with every one of their `metricId`s in
 * `acknowledgedBreakingMetrics`. The other 409s are a `ConflictError`, which the engine sends as
 * `\{"detail": "<message>"\}`.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ControlPlaneServiceClient, DeployOntologyVersionCommand } from "@coa/control-plane-client"; // ES Modules import
 * // const { ControlPlaneServiceClient, DeployOntologyVersionCommand } = require("@coa/control-plane-client"); // CommonJS import
 * // import type { ControlPlaneServiceClientConfig } from "@coa/control-plane-client";
 * const config = {}; // type is ControlPlaneServiceClientConfig
 * const client = new ControlPlaneServiceClient(config);
 * const input = { // DeployOntologyVersionInput
 *   namespaceId: "STRING_VALUE", // required
 *   version: Number("int"), // required
 *   acknowledgedBreakingMetrics: [ // BreakingMetricIdList
 *     "STRING_VALUE",
 *   ],
 * };
 * const command = new DeployOntologyVersionCommand(input);
 * const response = await client.send(command);
 * // { // DeployOntologyVersionOutput
 * //   deploymentId: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param DeployOntologyVersionCommandInput - {@link DeployOntologyVersionCommandInput}
 * @returns {@link DeployOntologyVersionCommandOutput}
 * @see {@link DeployOntologyVersionCommandInput} for command's `input` shape.
 * @see {@link DeployOntologyVersionCommandOutput} for command's `response` shape.
 * @see {@link ControlPlaneServiceClientResolvedConfig | config} for ControlPlaneServiceClient's `config` shape.
 *
 * @throws {@link ConflictError} (client fault)
 *  Returned with HTTP 409 when a request conflicts with the current state of the resource, such as a duplicate.
 *
 * @throws {@link BreakingMetricsConflictError} (client fault)
 *  Returned with HTTP 409 by `DeployOntologyVersion` when governed metrics would break and the
 * request did not acknowledge every one of them. The engine sends it in its FastAPI error wrapper,
 * so the fields are under `detail`: `{"detail": {"message": "...", "breakingMetrics": [...]}}`.
 * Deploy again with every one of their `metricId`s in `acknowledgedBreakingMetrics`.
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
 * @example Deploy v2, acknowledging the metric it breaks
 * ```javascript
 * //
 * const input = {
 *   acknowledgedBreakingMetrics: [
 *     "monthly_revenue"
 *   ],
 *   namespaceId: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
 *   version: 2
 * };
 * const command = new DeployOntologyVersionCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   deploymentId: "20261014T090500Z-1a2b3c4d"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class DeployOntologyVersionCommand extends $Command
  .classBuilder<
    DeployOntologyVersionCommandInput,
    DeployOntologyVersionCommandOutput,
    ControlPlaneServiceClientResolvedConfig,
    ServiceInputTypes,
    ServiceOutputTypes
  >()
  .ep(commonParams)
  .m(function (this: any, Command: any, cs: any, config: ControlPlaneServiceClientResolvedConfig, o: any) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
  })
  .s("ControlPlaneService", "DeployOntologyVersion", {})
  .n("ControlPlaneServiceClient", "DeployOntologyVersionCommand")
  .sc(DeployOntologyVersion$)
  .build() {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeployOntologyVersionInput;
      output: DeployOntologyVersionOutput;
    };
    sdk: {
      input: DeployOntologyVersionCommandInput;
      output: DeployOntologyVersionCommandOutput;
    };
  };
}
