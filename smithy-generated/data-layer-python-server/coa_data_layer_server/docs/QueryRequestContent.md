# QueryRequestContent


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**query** | **str** | Natural-language question to answer. | 
**execute** | **bool** | Whether to execute the generated query (versus translate only). | [optional] 
**tier_override** | **float** | Pin resolution to a specific tier (1, 2 or 3), bypassing automatic routing. | [optional] 
**mode** | [**QueryMode**](QueryMode.md) |  | [optional] 
**allow_clarification** | **bool** | Whether the response may be a clarification instead of an answer. Defaults to true. Set false for callers with no person to answer a follow-up, such as benchmark runs, scheduled jobs and autonomous agents: an ambiguous question is then answered with its most likely meaning, and the answer says which meaning it used. | [optional] 
**answers_clarification** | [**ClarificationAnswer**](ClarificationAnswer.md) |  | [optional] 
**strategy** | [**QueryStrategy**](QueryStrategy.md) |  | [optional] 
**dimensions** | [**List[DimensionFilter]**](DimensionFilter.md) | Dimension filters to constrain the query. | [optional] 
**timeout_ms** | **float** | Maximum time to wait for the query, in milliseconds. A caller may narrow the service&#39;s own REST budget (29,000 ms) but not widen it. | [optional] 
**include_supporting** | **bool** | Whether to include supporting content in the response. When false, &#x60;supportingContent&#x60; and the &#x60;supportingStatements&#x60; property of each &#x60;graphContext&#x60; entity are omitted; the entities and relationships are still returned. | [optional] 
**include_debug_info** | **bool** | When true, include the generated SQL (&#x60;queryUsed&#x60;) and SPARQL (&#x60;sparqlGenerated&#x60;) in the response for debugging and observability. Defaults to false on this API; when unset or false, both fields are omitted. The MCP &#x60;query&#x60; tool and the Playground default it to true.  **Security:** these fields expose internal schema, so each is gated on the right to see the schema it reveals: &#x60;queryUsed&#x60; (table and column names, joins) on &#x60;viewSource&#x60;, and &#x60;sparqlGenerated&#x60; (ontology class and property names) on &#x60;viewOntology&#x60;. A caller lacking a right still gets a successful response, with that field omitted. | [optional] 
**max_results** | **float** | Maximum number of result rows to return. | [optional] 
**include_llm_usage** | **bool** | When true, include &#x60;llmUsage&#x60; (provider-reported text-LLM tokens, grouped by model for downstream pricing) in the result. Observability only; it never changes how the query runs. | [optional] 
**name_catalog** | **bool** | When true, NL-to-SPARQL (&#x60;strategy: \&quot;nl_to_sparql\&quot;&#x60;) also checks the names a question uses against the labels stored in the graph source, not only for an exact stored match. These checks help write the query; they do not change which rows a valid query returns. Absent &#x3D; the deployment default; an explicit false turns the checks off. The MCP &#x60;query&#x60; tool takes the same parameter. | [optional] 
**shacl_blocking** | **bool** | Per-request SHACL blocking mode. When true, result rows that fail conformance against the namespace&#39;s published SHACL shapes are WITHHELD from the response (drop-and-log) rather than merely annotated. Absent &#x3D; the serve deployment default (informational/non-blocking, rows never dropped). | [optional] 
**explain_violations** | **bool** | Per-request opt-in for the SHACL denial-explanation layer. When true AND a Bedrock explain guardrail is configured server-side, rows that fail conformance carry a plain-language explanation generated from the SANITIZED findings only (constraint identity + message; never the row&#39;s cell values). Absent/false &#x3D; no explanation is generated (default off). With no guardrail configured the server fails closed and returns no explanation even when this is true. | [optional] 

## Example

```python
from coa_data_layer_server.models.query_request_content import QueryRequestContent

# TODO update the JSON string below
json = "{}"
# create an instance of QueryRequestContent from a JSON string
query_request_content_instance = QueryRequestContent.from_json(json)
# print the JSON string representation of the object
print(QueryRequestContent.to_json())

# convert the object into a dict
query_request_content_dict = query_request_content_instance.to_dict()
# create an instance of QueryRequestContent from a dict
query_request_content_from_dict = QueryRequestContent.from_dict(query_request_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


