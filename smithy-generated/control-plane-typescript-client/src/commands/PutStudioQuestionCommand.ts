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
import type { PutStudioQuestionInput, PutStudioQuestionOutput } from "../models/models_0";
import { PutStudioQuestion$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
export { $Command };
/**
 * @public
 *
 * The input for {@link PutStudioQuestionCommand}.
 */
export interface PutStudioQuestionCommandInput extends PutStudioQuestionInput {}
/**
 * @public
 *
 * The output of {@link PutStudioQuestionCommand}.
 */
export interface PutStudioQuestionCommandOutput extends PutStudioQuestionOutput, __MetadataBearer {}

/**
 * Create or replace a competency question. Changing its text clears its latest check.
 *
 * Errors: 409 `TooManyQuestions` (a namespace holds at most 200). 422 `InvalidQuestion` for a malformed id, an empty or too long text, or too long an expectation.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ControlPlaneServiceClient, PutStudioQuestionCommand } from "@coa/control-plane-client"; // ES Modules import
 * // const { ControlPlaneServiceClient, PutStudioQuestionCommand } = require("@coa/control-plane-client"); // CommonJS import
 * // import type { ControlPlaneServiceClientConfig } from "@coa/control-plane-client";
 * const config = {}; // type is ControlPlaneServiceClientConfig
 * const client = new ControlPlaneServiceClient(config);
 * const input = { // PutStudioQuestionInput
 *   namespaceId: "STRING_VALUE", // required
 *   questionId: "STRING_VALUE", // required
 *   text: "STRING_VALUE", // required
 *   expectation: "STRING_VALUE",
 * };
 * const command = new PutStudioQuestionCommand(input);
 * const response = await client.send(command);
 * // { // PutStudioQuestionOutput
 * //   questionId: "STRING_VALUE", // required
 * //   text: "STRING_VALUE", // required
 * //   expectation: "STRING_VALUE",
 * //   lastCheck: { // StudioQuestionCheck
 * //     proposalId: "STRING_VALUE", // required
 * //     revision: Number("int"), // required
 * //     status: "answerable" || "expressible" || "not_expressible", // required
 * //     query: "STRING_VALUE",
 * //     rowCount: Number("int"), // required
 * //     truncated: true || false,
 * //     sample: [ // StudioQueryRowList // required
 * //       [ // StudioQueryRow
 * //         { // StudioQueryCell
 * //           type: "uri" || "literal" || "bnode" || "value", // required
 * //           value: "STRING_VALUE", // required
 * //           datatype: "STRING_VALUE",
 * //           lang: "STRING_VALUE",
 * //         },
 * //       ],
 * //     ],
 * //     explanation: "STRING_VALUE",
 * //     changeSetId: "STRING_VALUE",
 * //     checkedAt: "STRING_VALUE", // required
 * //     withheld: true || false,
 * //   },
 * //   createdAt: "STRING_VALUE",
 * //   updatedAt: "STRING_VALUE",
 * //   updatedBy: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param PutStudioQuestionCommandInput - {@link PutStudioQuestionCommandInput}
 * @returns {@link PutStudioQuestionCommandOutput}
 * @see {@link PutStudioQuestionCommandInput} for command's `input` shape.
 * @see {@link PutStudioQuestionCommandOutput} for command's `response` shape.
 * @see {@link ControlPlaneServiceClientResolvedConfig | config} for ControlPlaneServiceClient's `config` shape.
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
 * @example Add a competency question
 * ```javascript
 * //
 * const input = {
 *   expectation: "Patient names with medication names",
 *   namespaceId: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
 *   questionId: "6f1c2d3e-q1",
 *   text: "Which medications did each patient receive?"
 * };
 * const command = new PutStudioQuestionCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   createdAt: "2026-10-21T09:00:00+00:00",
 *   expectation: "Patient names with medication names",
 *   questionId: "6f1c2d3e-q1",
 *   text: "Which medications did each patient receive?",
 *   updatedAt: "2026-10-21T09:00:00+00:00",
 *   updatedBy: "steward@example.com"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class PutStudioQuestionCommand extends $Command
  .classBuilder<
    PutStudioQuestionCommandInput,
    PutStudioQuestionCommandOutput,
    ControlPlaneServiceClientResolvedConfig,
    ServiceInputTypes,
    ServiceOutputTypes
  >()
  .ep(commonParams)
  .m(function (this: any, Command: any, cs: any, config: ControlPlaneServiceClientResolvedConfig, o: any) {
    return [getEndpointPlugin(config, Command.getEndpointParameterInstructions())];
  })
  .s("ControlPlaneService", "PutStudioQuestion", {})
  .n("ControlPlaneServiceClient", "PutStudioQuestionCommand")
  .sc(PutStudioQuestion$)
  .build() {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: PutStudioQuestionInput;
      output: PutStudioQuestionOutput;
    };
    sdk: {
      input: PutStudioQuestionCommandInput;
      output: PutStudioQuestionCommandOutput;
    };
  };
}
