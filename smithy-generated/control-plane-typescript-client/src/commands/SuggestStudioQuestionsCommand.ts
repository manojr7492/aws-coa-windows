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
import type { SuggestStudioQuestionsInput, SuggestStudioQuestionsOutput } from "../models/models_0";
import { SuggestStudioQuestions$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
export { $Command };
/**
 * @public
 *
 * The input for {@link SuggestStudioQuestionsCommand}.
 */
export interface SuggestStudioQuestionsCommandInput extends SuggestStudioQuestionsInput {}
/**
 * @public
 *
 * The output of {@link SuggestStudioQuestionsCommand}.
 */
export interface SuggestStudioQuestionsCommandOutput extends SuggestStudioQuestionsOutput, __MetadataBearer {}

/**
 * Ask the assistant to suggest competency questions for the namespace. It begins a turn like `SendStudioMessage`: the assistant reads the draft's classes, relationships, attributes and table mappings, and the documents' lexical graph when the namespace has one, then shows them in a `question_suggestions` event: up to 5, as it is asked for 3 to 5, without a repeat of a question the namespace holds and none past its 200. None is saved: the user adds the ones they want with `PutStudioQuestion`. The database's rows are not read. The turn hides the governed metrics whoever asks, so its questions name none and every caller reads them.
 *
 * The turn's message is fixed, so the content filter has nothing of it to screen; the namespace's newest questions, which go with it so that the assistant suggests others, and the tools' results are screened as in any turn.
 *
 * No `clientToken`: a repeat while the turn runs is a 409 `TurnInProgress` naming its `turnId`, and a repeat after it ended suggests again.
 *
 * Errors: 404 `ProposalNotFound` or `StudioDraftNotOpen`. 409 `ProposalNotEditable` (with `status`), `TurnInProgress` (with the running `turnId`), `ConversationFull` or `TooManyQuestions` (the namespace holds 200 questions already).
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ControlPlaneServiceClient, SuggestStudioQuestionsCommand } from "@coa/control-plane-client"; // ES Modules import
 * // const { ControlPlaneServiceClient, SuggestStudioQuestionsCommand } = require("@coa/control-plane-client"); // CommonJS import
 * // import type { ControlPlaneServiceClientConfig } from "@coa/control-plane-client";
 * const config = {}; // type is ControlPlaneServiceClientConfig
 * const client = new ControlPlaneServiceClient(config);
 * const input = { // SuggestStudioQuestionsInput
 *   namespaceId: "STRING_VALUE", // required
 *   proposalId: "STRING_VALUE", // required
 * };
 * const command = new SuggestStudioQuestionsCommand(input);
 * const response = await client.send(command);
 * // { // SuggestStudioQuestionsOutput
 * //   turnId: "STRING_VALUE", // required
 * //   seq: Number("int"), // required
 * // };
 *
 * ```
 *
 * @param SuggestStudioQuestionsCommandInput - {@link SuggestStudioQuestionsCommandInput}
 * @returns {@link SuggestStudioQuestionsCommandOutput}
 * @see {@link SuggestStudioQuestionsCommandInput} for command's `input` shape.
 * @see {@link SuggestStudioQuestionsCommandOutput} for command's `response` shape.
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
 * @example Ask the assistant to suggest questions
 * ```javascript
 * //
 * const input = {
 *   namespaceId: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
 *   proposalId: "0f1e2d3c-4b5a-4968-8776-655443322110"
 * };
 * const command = new SuggestStudioQuestionsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   seq: 58,
 *   turnId: "20261021T092000000000Z-6b7c8d9e"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class SuggestStudioQuestionsCommand extends $Command
  .classBuilder<
    SuggestStudioQuestionsCommandInput,
    SuggestStudioQuestionsCommandOutput,
    ControlPlaneServiceClientResolvedConfig,
    ServiceInputTypes,
    ServiceOutputTypes
  >()
  .ep(commonParams)
  .m(function (this: any, Command: any, cs: any, config: ControlPlaneServiceClientResolvedConfig, o: any) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
  })
  .s("ControlPlaneService", "SuggestStudioQuestions", {})
  .n("ControlPlaneServiceClient", "SuggestStudioQuestionsCommand")
  .sc(SuggestStudioQuestions$)
  .build() {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: SuggestStudioQuestionsInput;
      output: SuggestStudioQuestionsOutput;
    };
    sdk: {
      input: SuggestStudioQuestionsCommandInput;
      output: SuggestStudioQuestionsCommandOutput;
    };
  };
}
