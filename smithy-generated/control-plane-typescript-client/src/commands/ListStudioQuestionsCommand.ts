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
import type { ListStudioQuestionsInput, ListStudioQuestionsOutput } from "../models/models_0";
import { ListStudioQuestions$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
export { $Command };
/**
 * @public
 *
 * The input for {@link ListStudioQuestionsCommand}.
 */
export interface ListStudioQuestionsCommandInput extends ListStudioQuestionsInput {}
/**
 * @public
 *
 * The output of {@link ListStudioQuestionsCommand}.
 */
export interface ListStudioQuestionsCommandOutput extends ListStudioQuestionsOutput, __MetadataBearer {}

/**
 * List the namespace's competency questions with their latest check, oldest first, one page at a time. Every draft of the namespace shares them.
 *
 * Keep paging until `nextToken` is absent. A token resumes after the last question of its page, so a question deleted meanwhile does not shift the next page; a malformed token, or one from another namespace, is a 400.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ControlPlaneServiceClient, ListStudioQuestionsCommand } from "@coa/control-plane-client"; // ES Modules import
 * // const { ControlPlaneServiceClient, ListStudioQuestionsCommand } = require("@coa/control-plane-client"); // CommonJS import
 * // import type { ControlPlaneServiceClientConfig } from "@coa/control-plane-client";
 * const config = {}; // type is ControlPlaneServiceClientConfig
 * const client = new ControlPlaneServiceClient(config);
 * const input = { // ListStudioQuestionsInput
 *   namespaceId: "STRING_VALUE", // required
 *   nextToken: "STRING_VALUE",
 *   maxResults: Number("int"),
 * };
 * const command = new ListStudioQuestionsCommand(input);
 * const response = await client.send(command);
 * // { // ListStudioQuestionsOutput
 * //   nextToken: "STRING_VALUE",
 * //   questions: [ // StudioQuestionList // required
 * //     { // StudioQuestion
 * //       questionId: "STRING_VALUE", // required
 * //       text: "STRING_VALUE", // required
 * //       expectation: "STRING_VALUE",
 * //       lastCheck: { // StudioQuestionCheck
 * //         proposalId: "STRING_VALUE", // required
 * //         revision: Number("int"), // required
 * //         status: "answerable" || "expressible" || "not_expressible", // required
 * //         query: "STRING_VALUE",
 * //         rowCount: Number("int"), // required
 * //         truncated: true || false,
 * //         sample: [ // StudioQueryRowList // required
 * //           [ // StudioQueryRow
 * //             { // StudioQueryCell
 * //               type: "uri" || "literal" || "bnode" || "value", // required
 * //               value: "STRING_VALUE", // required
 * //               datatype: "STRING_VALUE",
 * //               lang: "STRING_VALUE",
 * //             },
 * //           ],
 * //         ],
 * //         explanation: "STRING_VALUE",
 * //         changeSetId: "STRING_VALUE",
 * //         checkedAt: "STRING_VALUE", // required
 * //         withheld: true || false,
 * //       },
 * //       createdAt: "STRING_VALUE",
 * //       updatedAt: "STRING_VALUE",
 * //       updatedBy: "STRING_VALUE",
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param ListStudioQuestionsCommandInput - {@link ListStudioQuestionsCommandInput}
 * @returns {@link ListStudioQuestionsCommandOutput}
 * @see {@link ListStudioQuestionsCommandInput} for command's `input` shape.
 * @see {@link ListStudioQuestionsCommandOutput} for command's `response` shape.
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
 * @example List the competency questions
 * ```javascript
 * //
 * const input = {
 *   namespaceId: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d"
 * };
 * const command = new ListStudioQuestionsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   questions: [
 *     {
 *       createdAt: "2026-10-21T09:00:00+00:00",
 *       expectation: "Patient names with medication names",
 *       lastCheck: {
 *         checkedAt: "2026-10-21T09:10:00+00:00",
 *         explanation: "The draft relates patients to medications, but no document mentions one yet.",
 *         proposalId: "0f1e2d3c-4b5a-4968-8776-655443322110",
 *         query: "SELECT ?p ?m WHERE { ?p <http://coa.amazon.com/namespace/a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d/ontology/induced#patient_receives> ?m }",
 *         revision: 10,
 *         rowCount: 0,
 *         sample:         [],
 *         status: "expressible"
 *       },
 *       questionId: "6f1c2d3e-q1",
 *       text: "Which medications did each patient receive?",
 *       updatedAt: "2026-10-21T09:00:00+00:00",
 *       updatedBy: "steward@example.com"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListStudioQuestionsCommand extends $Command
  .classBuilder<
    ListStudioQuestionsCommandInput,
    ListStudioQuestionsCommandOutput,
    ControlPlaneServiceClientResolvedConfig,
    ServiceInputTypes,
    ServiceOutputTypes
  >()
  .ep(commonParams)
  .m(function (this: any, Command: any, cs: any, config: ControlPlaneServiceClientResolvedConfig, o: any) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
  })
  .s("ControlPlaneService", "ListStudioQuestions", {})
  .n("ControlPlaneServiceClient", "ListStudioQuestionsCommand")
  .sc(ListStudioQuestions$)
  .build() {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListStudioQuestionsInput;
      output: ListStudioQuestionsOutput;
    };
    sdk: {
      input: ListStudioQuestionsCommandInput;
      output: ListStudioQuestionsCommandOutput;
    };
  };
}
