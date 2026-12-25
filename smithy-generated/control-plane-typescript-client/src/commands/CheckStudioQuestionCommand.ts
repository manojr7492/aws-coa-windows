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
import type { CheckStudioQuestionInput, CheckStudioQuestionOutput } from "../models/models_0";
import { CheckStudioQuestion$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
export { $Command };
/**
 * @public
 *
 * The input for {@link CheckStudioQuestionCommand}.
 */
export interface CheckStudioQuestionCommandInput extends CheckStudioQuestionInput {}
/**
 * @public
 *
 * The output of {@link CheckStudioQuestionCommand}.
 */
export interface CheckStudioQuestionCommandOutput extends CheckStudioQuestionOutput, __MetadataBearer {}

/**
 * Ask the assistant to check a competency question against the draft. It begins a turn like `SendStudioMessage`: the assistant writes a SPARQL query, runs it, and records its verdict on the question; for a question that is not expressible it may propose a change set.
 *
 * The deployment's content filter, when it has one, screens the question's text and expectation first. A blocked question ends the turn `limited` with `messageCode` `QUESTION_BLOCKED`, and no check is recorded.
 *
 * No `clientToken`: a repeat while the check runs is a 409 `TurnInProgress` naming its `turnId`, and a repeat after it ended checks the question again, which only replaces its latest check.
 *
 * Errors: 404 `ProposalNotFound`, `StudioDraftNotOpen` or `QuestionNotFound`. 409 `ProposalNotEditable` (with `status`), `TurnInProgress` (with the running `turnId`) or `ConversationFull`. 422 `InvalidQuestion` for a malformed id.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ControlPlaneServiceClient, CheckStudioQuestionCommand } from "@coa/control-plane-client"; // ES Modules import
 * // const { ControlPlaneServiceClient, CheckStudioQuestionCommand } = require("@coa/control-plane-client"); // CommonJS import
 * // import type { ControlPlaneServiceClientConfig } from "@coa/control-plane-client";
 * const config = {}; // type is ControlPlaneServiceClientConfig
 * const client = new ControlPlaneServiceClient(config);
 * const input = { // CheckStudioQuestionInput
 *   namespaceId: "STRING_VALUE", // required
 *   proposalId: "STRING_VALUE", // required
 *   questionId: "STRING_VALUE", // required
 * };
 * const command = new CheckStudioQuestionCommand(input);
 * const response = await client.send(command);
 * // { // CheckStudioQuestionOutput
 * //   turnId: "STRING_VALUE", // required
 * //   seq: Number("int"), // required
 * // };
 *
 * ```
 *
 * @param CheckStudioQuestionCommandInput - {@link CheckStudioQuestionCommandInput}
 * @returns {@link CheckStudioQuestionCommandOutput}
 * @see {@link CheckStudioQuestionCommandInput} for command's `input` shape.
 * @see {@link CheckStudioQuestionCommandOutput} for command's `response` shape.
 * @see {@link ControlPlaneServiceClientResolvedConfig | config} for ControlPlaneServiceClient's `config` shape.
 *
 * @throws {@link NotFoundError} (client fault)
 *  Returned with HTTP 404 when the requested resource does not exist.
 *
 * @throws {@link StudioConflictError} (client fault)
 *  Returned with HTTP 409 when the Ontology designer refuses a request in the current state of the
 * draft, the proposal or the namespace. The engine sends it in its FastAPI error wrapper, so the
 * fields are under `detail`: `{"detail": {"code": "DraftConflict", "message": "...", "revision": 7}}`.
 * Each operation lists the codes it can return.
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
 * @example Ask the assistant to check a question
 * ```javascript
 * //
 * const input = {
 *   namespaceId: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
 *   proposalId: "0f1e2d3c-4b5a-4968-8776-655443322110",
 *   questionId: "6f1c2d3e-q1"
 * };
 * const command = new CheckStudioQuestionCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   seq: 41,
 *   turnId: "20261021T091000000000Z-5a6b7c8d"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class CheckStudioQuestionCommand extends $Command
  .classBuilder<
    CheckStudioQuestionCommandInput,
    CheckStudioQuestionCommandOutput,
    ControlPlaneServiceClientResolvedConfig,
    ServiceInputTypes,
    ServiceOutputTypes
  >()
  .ep(commonParams)
  .m(function (this: any, Command: any, cs: any, config: ControlPlaneServiceClientResolvedConfig, o: any) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
  })
  .s("ControlPlaneService", "CheckStudioQuestion", {})
  .n("ControlPlaneServiceClient", "CheckStudioQuestionCommand")
  .sc(CheckStudioQuestion$)
  .build() {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CheckStudioQuestionInput;
      output: CheckStudioQuestionOutput;
    };
    sdk: {
      input: CheckStudioQuestionCommandInput;
      output: CheckStudioQuestionCommandOutput;
    };
  };
}
