# PdfTextExtraction

How a PDF's page content is turned into text.  `EMBEDDED_TEXT` reads the text layer the PDF carries. On a drawing or a drawing-heavy page that layer can hold bare numbers without their labels, or nothing at all. `VISION_LLM` has a multimodal model read each rendered page, and is billed per page.

## Enum

* `EMBEDDED_TEXT` (value: `'embedded_text'`)

* `VISION_LLM` (value: `'vision_llm'`)

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


