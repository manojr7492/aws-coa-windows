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
import type { GetRuleImportJobInput, GetRuleImportJobOutput } from "../models/models_0";
import { GetRuleImportJob$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
export { $Command };
/**
 * @public
 *
 * The input for {@link GetRuleImportJobCommand}.
 */
export interface GetRuleImportJobCommandInput extends GetRuleImportJobInput {}
/**
 * @public
 *
 * The output of {@link GetRuleImportJobCommand}.
 */
export interface GetRuleImportJobCommandOutput extends GetRuleImportJobOutput, __MetadataBearer {}

/**
 * Poll an async Rule-import job (parity with the Metrics import-job pattern).
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ControlPlaneServiceClient, GetRuleImportJobCommand } from "@coa/control-plane-client"; // ES Modules import
 * // const { ControlPlaneServiceClient, GetRuleImportJobCommand } = require("@coa/control-plane-client"); // CommonJS import
 * // import type { ControlPlaneServiceClientConfig } from "@coa/control-plane-client";
 * const config = {}; // type is ControlPlaneServiceClientConfig
 * const client = new ControlPlaneServiceClient(config);
 * const input = { // GetRuleImportJobInput
 *   namespaceId: "STRING_VALUE", // required
 *   jobId: "STRING_VALUE", // required
 * };
 * const command = new GetRuleImportJobCommand(input);
 * const response = await client.send(command);
 * // { // GetRuleImportJobOutput
 * //   jobId: "STRING_VALUE", // required
 * //   status: "STRING_VALUE", // required
 * //   error: "STRING_VALUE",
 * //   errors: [ // RuleWarningList
 * //     "STRING_VALUE",
 * //   ],
 * //   importedCount: Number("int"),
 * //   processed: Number("int"),
 * //   total: Number("int"),
 * //   skippedUnchanged: Number("int"),
 * //   changed: Number("int"),
 * //   warnings: [
 * //     "STRING_VALUE",
 * //   ],
 * // };
 *
 * ```
 *
 * @param GetRuleImportJobCommandInput - {@link GetRuleImportJobCommandInput}
 * @returns {@link GetRuleImportJobCommandOutput}
 * @see {@link GetRuleImportJobCommandInput} for command's `input` shape.
 * @see {@link GetRuleImportJobCommandOutput} for command's `response` shape.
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
 * @example Poll a completed Rule-import job
 * ```javascript
 * //
 * const input = {
 *   jobId: "9b0c3d4e-5f6a-4b7c-8d9e-0f1a2b3c4d5e",
 *   namespaceId: "8e1eaf86-6e9b-4cf4-91a7-285c74b485c0"
 * };
 * const command = new GetRuleImportJobCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   importedCount: 3,
 *   jobId: "9b0c3d4e-5f6a-4b7c-8d9e-0f1a2b3c4d5e",
 *   status: "completed"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetRuleImportJobCommand extends $Command
  .classBuilder<
    GetRuleImportJobCommandInput,
    GetRuleImportJobCommandOutput,
    ControlPlaneServiceClientResolvedConfig,
    ServiceInputTypes,
    ServiceOutputTypes
  >()
  .ep(commonParams)
  .m(function (this: any, Command: any, cs: any, config: ControlPlaneServiceClientResolvedConfig, o: any) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
  })
  .s("ControlPlaneService", "GetRuleImportJob", {})
  .n("ControlPlaneServiceClient", "GetRuleImportJobCommand")
  .sc(GetRuleImportJob$)
  .build() {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetRuleImportJobInput;
      output: GetRuleImportJobOutput;
    };
    sdk: {
      input: GetRuleImportJobCommandInput;
      output: GetRuleImportJobCommandOutput;
    };
  };
}
