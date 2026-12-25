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
import type { DeleteStudioQuestionInput, DeleteStudioQuestionOutput } from "../models/models_0";
import { DeleteStudioQuestion$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
export { $Command };
/**
 * @public
 *
 * The input for {@link DeleteStudioQuestionCommand}.
 */
export interface DeleteStudioQuestionCommandInput extends DeleteStudioQuestionInput {}
/**
 * @public
 *
 * The output of {@link DeleteStudioQuestionCommand}.
 */
export interface DeleteStudioQuestionCommandOutput extends DeleteStudioQuestionOutput, __MetadataBearer {}

/**
 * Delete a competency question; deleting one that is gone succeeds.
 *
 * Errors: 422 `InvalidQuestion` for a malformed id.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ControlPlaneServiceClient, DeleteStudioQuestionCommand } from "@coa/control-plane-client"; // ES Modules import
 * // const { ControlPlaneServiceClient, DeleteStudioQuestionCommand } = require("@coa/control-plane-client"); // CommonJS import
 * // import type { ControlPlaneServiceClientConfig } from "@coa/control-plane-client";
 * const config = {}; // type is ControlPlaneServiceClientConfig
 * const client = new ControlPlaneServiceClient(config);
 * const input = { // DeleteStudioQuestionInput
 *   namespaceId: "STRING_VALUE", // required
 *   questionId: "STRING_VALUE", // required
 * };
 * const command = new DeleteStudioQuestionCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeleteStudioQuestionCommandInput - {@link DeleteStudioQuestionCommandInput}
 * @returns {@link DeleteStudioQuestionCommandOutput}
 * @see {@link DeleteStudioQuestionCommandInput} for command's `input` shape.
 * @see {@link DeleteStudioQuestionCommandOutput} for command's `response` shape.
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
 * @example Delete a competency question
 * ```javascript
 * //
 * const input = {
 *   namespaceId: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
 *   questionId: "6f1c2d3e-q1"
 * };
 * const command = new DeleteStudioQuestionCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class DeleteStudioQuestionCommand extends $Command
  .classBuilder<
    DeleteStudioQuestionCommandInput,
    DeleteStudioQuestionCommandOutput,
    ControlPlaneServiceClientResolvedConfig,
    ServiceInputTypes,
    ServiceOutputTypes
  >()
  .ep(commonParams)
  .m(function (this: any, Command: any, cs: any, config: ControlPlaneServiceClientResolvedConfig, o: any) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
  })
  .s("ControlPlaneService", "DeleteStudioQuestion", {})
  .n("ControlPlaneServiceClient", "DeleteStudioQuestionCommand")
  .sc(DeleteStudioQuestion$)
  .build() {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteStudioQuestionInput;
      output: {};
    };
    sdk: {
      input: DeleteStudioQuestionCommandInput;
      output: DeleteStudioQuestionCommandOutput;
    };
  };
}
