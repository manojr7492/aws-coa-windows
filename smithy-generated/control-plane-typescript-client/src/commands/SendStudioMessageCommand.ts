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
import type { SendStudioMessageInput, SendStudioMessageOutput } from "../models/models_0";
import { SendStudioMessage$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
export { $Command };
/**
 * @public
 *
 * The input for {@link SendStudioMessageCommand}.
 */
export interface SendStudioMessageCommandInput extends SendStudioMessageInput {}
/**
 * @public
 *
 * The output of {@link SendStudioMessageCommand}.
 */
export interface SendStudioMessageCommandOutput extends SendStudioMessageOutput, __MetadataBearer {}

/**
 * Send a message to the assistant. Its turn runs in the background: poll `ListStudioEvents` until the turn is no longer `running`. The assistant reads the draft and may propose change sets; it never changes the draft.
 *
 * The deployment's content filter, when it has one, screens what others wrote before the assistant reads it: the message with the labels of the selected terms, and what each of the assistant's reading tools returns (the draft's terms, the checks and query results). A blocked message ends the turn `limited` with `messageCode` `MESSAGE_BLOCKED` and no answer, and the assistant does not remember it in later turns. A blocked tool result is withheld from the assistant: its `tool_result` has status `error` and the summary `withheld by the content filter`.
 *
 * Each call starts a new turn; send a `clientToken` to make a retry safe.
 *
 * Errors: 404 `ProposalNotFound` or `StudioDraftNotOpen`. 409 `ProposalNotEditable` (with `status`), `TurnInProgress` (with the running `turnId`) or `ConversationFull` (the conversation holds 300 messages), each a `StudioConflictError` (`\{"detail": \{"code", "message", ...\}\}`). Reusing a `clientToken` within 24 hours is a 409 `ConflictError` (`\{"message": "..."\}`) when the message differs, when the first request is still running, or when the governed metrics are hidden from the caller now but were shown to the first turn, or the other way round. 422 `InvalidMessage` (empty or too long, or more than 20 selected terms) or `InvalidIri`.
 *
 * Through the REST API, the web application firewall refuses a request body over 8 KB with a bare 403 before the service sees it, so shorten a longer message: 4000 characters of Japanese text are over that size.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ControlPlaneServiceClient, SendStudioMessageCommand } from "@coa/control-plane-client"; // ES Modules import
 * // const { ControlPlaneServiceClient, SendStudioMessageCommand } = require("@coa/control-plane-client"); // CommonJS import
 * // import type { ControlPlaneServiceClientConfig } from "@coa/control-plane-client";
 * const config = {}; // type is ControlPlaneServiceClientConfig
 * const client = new ControlPlaneServiceClient(config);
 * const input = { // SendStudioMessageInput
 *   namespaceId: "STRING_VALUE", // required
 *   proposalId: "STRING_VALUE", // required
 *   text: "STRING_VALUE", // required
 *   selection: [ // StudioIriList
 *     "STRING_VALUE",
 *   ],
 *   clientToken: "STRING_VALUE",
 * };
 * const command = new SendStudioMessageCommand(input);
 * const response = await client.send(command);
 * // { // SendStudioMessageOutput
 * //   turnId: "STRING_VALUE", // required
 * //   seq: Number("int"), // required
 * // };
 *
 * ```
 *
 * @param SendStudioMessageCommandInput - {@link SendStudioMessageCommandInput}
 * @returns {@link SendStudioMessageCommandOutput}
 * @see {@link SendStudioMessageCommandInput} for command's `input` shape.
 * @see {@link SendStudioMessageCommandOutput} for command's `response` shape.
 * @see {@link ControlPlaneServiceClientResolvedConfig | config} for ControlPlaneServiceClient's `config` shape.
 *
 * @throws {@link NotFoundError} (client fault)
 *  Returned with HTTP 404 when the requested resource does not exist.
 *
 * @throws {@link ConflictError} (client fault)
 *  Returned with HTTP 409 when a request conflicts with the current state of the resource, such as a duplicate.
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
 * @example Ask the assistant about the selected class
 * ```javascript
 * //
 * const input = {
 *   namespaceId: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
 *   proposalId: "0f1e2d3c-4b5a-4968-8776-655443322110",
 *   selection: [
 *     "http://coa.amazon.com/namespace/a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d/ontology/induced#Medication"
 *   ],
 *   text: "Medication needs a parent class Treatment"
 * };
 * const command = new SendStudioMessageCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   seq: 12,
 *   turnId: "20261020T093958000000Z-1c2d3e4f"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class SendStudioMessageCommand extends $Command
  .classBuilder<
    SendStudioMessageCommandInput,
    SendStudioMessageCommandOutput,
    ControlPlaneServiceClientResolvedConfig,
    ServiceInputTypes,
    ServiceOutputTypes
  >()
  .ep(commonParams)
  .m(function (this: any, Command: any, cs: any, config: ControlPlaneServiceClientResolvedConfig, o: any) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
  })
  .s("ControlPlaneService", "SendStudioMessage", {})
  .n("ControlPlaneServiceClient", "SendStudioMessageCommand")
  .sc(SendStudioMessage$)
  .build() {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: SendStudioMessageInput;
      output: SendStudioMessageOutput;
    };
    sdk: {
      input: SendStudioMessageCommandInput;
      output: SendStudioMessageCommandOutput;
    };
  };
}
