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
import type { StopSourceIngestionInput, StopSourceIngestionOutput } from "../models/models_1";
import { StopSourceIngestion$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
export { $Command };
/**
 * @public
 *
 * The input for {@link StopSourceIngestionCommand}.
 */
export interface StopSourceIngestionCommandInput extends StopSourceIngestionInput {}
/**
 * @public
 *
 * The output of {@link StopSourceIngestionCommand}.
 */
export interface StopSourceIngestionCommandOutput extends StopSourceIngestionOutput, __MetadataBearer {}

/**
 * Stop the running ingestion of a document source.
 *
 * The request names the exact run the caller observed (`currentRunId` and
 * `ingestionGeneration` from GetSource), so a stop sent late cannot stop a
 * later run: it returns 409 with `code: RUN_CHANGED` instead. The stop is
 * recorded before the workflow is stopped, so no later write of the stopped
 * run changes the source. The response is `202` with `status: STOPPING`.
 * The source then moves to `SCAN_STOPPED` once the stopped run's data is
 * verified removed, or to `STOP_FAILED` if the removal fails. Data from
 * earlier completed runs is kept, and answers keep coming from the last
 * completed run during the removal and after it.
 *
 * `clientRequestToken` makes the call safe to retry: the same token with the
 * same run returns the same response, and the same token with a different
 * run returns 409 `IDEMPOTENCY_TOKEN_REUSED`. Once a stop of a run is
 * accepted, any stop that names the same run continues it, whatever the
 * token: it completes a stop whose request failed part-way, restarts the
 * removal of a `STOPPING` or `STOP_FAILED` source, and returns 202 for a run
 * that is already `SCAN_STOPPED`.
 *
 * The other 409 code is `EXECUTION_NOT_READY` (the ingestion has not
 * registered its workflow yet; retry). A 409 without a code means the source
 * has nothing to stop, is not a document source, or is being deleted. A 500
 * is safe to retry.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ControlPlaneServiceClient, StopSourceIngestionCommand } from "@coa/control-plane-client"; // ES Modules import
 * // const { ControlPlaneServiceClient, StopSourceIngestionCommand } = require("@coa/control-plane-client"); // CommonJS import
 * // import type { ControlPlaneServiceClientConfig } from "@coa/control-plane-client";
 * const config = {}; // type is ControlPlaneServiceClientConfig
 * const client = new ControlPlaneServiceClient(config);
 * const input = { // StopSourceIngestionInput
 *   namespaceId: "STRING_VALUE", // required
 *   sourceId: "STRING_VALUE", // required
 *   expectedRunId: "STRING_VALUE", // required
 *   expectedGeneration: Number("long"), // required
 *   clientRequestToken: "STRING_VALUE", // required
 * };
 * const command = new StopSourceIngestionCommand(input);
 * const response = await client.send(command);
 * // { // StopSourceIngestionOutput
 * //   sourceId: "STRING_VALUE", // required
 * //   status: "REGISTERED" || "SCANNING" || "SCANNING_ENTITY_EXTRACTION" || "SCANNING_KG_BUILD" || "ENRICHING" || "PENDING_REVIEW" || "RESCAN_REVIEW" || "APPROVING" || "APPROVAL_FAILED" || "REJECTING" || "REJECTION_FAILED" || "COMPLETED" || "APPROVED" || "REJECTED" || "SCAN_FAILED" || "STOPPING" || "SCAN_STOPPED" || "STOP_FAILED" || "DELETING" || "DELETED" || "DELETE_FAILED", // required
 * //   runId: "STRING_VALUE", // required
 * //   generation: Number("long"), // required
 * // };
 *
 * ```
 *
 * @param StopSourceIngestionCommandInput - {@link StopSourceIngestionCommandInput}
 * @returns {@link StopSourceIngestionCommandOutput}
 * @see {@link StopSourceIngestionCommandInput} for command's `input` shape.
 * @see {@link StopSourceIngestionCommandOutput} for command's `response` shape.
 * @see {@link ControlPlaneServiceClientResolvedConfig | config} for ControlPlaneServiceClient's `config` shape.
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
 * @example Stop a document ingestion that is still running
 * ```javascript
 * //
 * const input = {
 *   clientRequestToken: "a70350a4-abf1-4d52-9ed4-1452b04be539",
 *   expectedGeneration: 3,
 *   expectedRunId: "4a7c45c7-a837-4d4d-85c9-e2edc4c52f03",
 *   namespaceId: "3f2504e0-4f89-41d3-9a0c-0305e82c3301",
 *   sourceId: "src-7f3a9c1e"
 * };
 * const command = new StopSourceIngestionCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   generation: 3,
 *   runId: "4a7c45c7-a837-4d4d-85c9-e2edc4c52f03",
 *   sourceId: "src-7f3a9c1e",
 *   status: "STOPPING"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class StopSourceIngestionCommand extends $Command
  .classBuilder<
    StopSourceIngestionCommandInput,
    StopSourceIngestionCommandOutput,
    ControlPlaneServiceClientResolvedConfig,
    ServiceInputTypes,
    ServiceOutputTypes
  >()
  .ep(commonParams)
  .m(function (this: any, Command: any, cs: any, config: ControlPlaneServiceClientResolvedConfig, o: any) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
  })
  .s("ControlPlaneService", "StopSourceIngestion", {})
  .n("ControlPlaneServiceClient", "StopSourceIngestionCommand")
  .sc(StopSourceIngestion$)
  .build() {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: StopSourceIngestionInput;
      output: StopSourceIngestionOutput;
    };
    sdk: {
      input: StopSourceIngestionCommandInput;
      output: StopSourceIngestionCommandOutput;
    };
  };
}
