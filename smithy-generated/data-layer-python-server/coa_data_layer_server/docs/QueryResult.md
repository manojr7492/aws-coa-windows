# QueryResult

The top-level result of a query: the answering tier, confidence, tabular rows and/or a synthesized answer, the query that ran, supporting content, graph context, and an execution trace.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**tier** | **float** | The answering tier that produced this result. | 
**confidence** | [**ConfidenceScore**](ConfidenceScore.md) |  | 
**result_rows** | **List[Dict[str, str]]** | Tabular result rows returned by the query. | [optional] 
**synthesized_answer** | **str** | Natural-language answer synthesized from the results. | [optional] 
**query_used** | **str** | The query that was executed to produce the result. | [optional] 
**sparql_generated** | **str** | The SPARQL query generated for the result, if any. | [optional] 
**supporting_content** | [**List[SupportingContent]**](SupportingContent.md) | Knowledge-base chunks supporting the answer. | [optional] 
**graph_context** | [**GraphContext**](GraphContext.md) |  | [optional] 
**trace** | [**List[TraceStep]**](TraceStep.md) | Step-by-step execution trace of the query. | 
**ontology_version** | **str** | Version of the ontology the query ran against. | [optional] 
**data_sources** | **List[str]** | Identifiers of the data sources that contributed to the result. | [optional] 
**partial** | **bool** | Whether the result is partial (incomplete). | [optional] 
**execution_mode** | **str** | The execution mode that produced this result: \&quot;standard\&quot; or \&quot;deep-reasoning\&quot;. Deep Reasoning is a mode orthogonal to the tier cascade, so a client labels an answer by this field rather than inferring mode from &#x60;tier&#x60; (a Deep Reasoning answer resolves at tier 3 but is not Standard mode&#39;s Tier-3 result). Absent on responses that do not set it. | [optional] 
**llm_usage** | [**LlmUsageMetrics**](LlmUsageMetrics.md) |  | [optional] 
**clarification** | [**Clarification**](Clarification.md) |  | [optional] 
**outcome_code** | [**QueryOutcomeCode**](QueryOutcomeCode.md) |  | [optional] 
**structured_rows** | [**List[StructuredRow]**](StructuredRow.md) | Every row the answer&#39;s figures come from (governed metric, SQL or SPARQL), each tagged with the source query that produced it. | [optional] 
**sql_sources** | [**List[SqlSource]**](SqlSource.md) | The source queries behind &#x60;structuredRows&#x60;. The &#x60;query&#x60; text follows the same rule as &#x60;queryUsed&#x60;: it is returned only when &#x60;includeDebugInfo&#x60; is honoured for the caller. | [optional] 
**citations** | [**List[Citation]**](Citation.md) | One list of the answer&#39;s citations: &#x60;sql&#x60; for figures, &#x60;doc&#x60; for document statements and &#x60;sub&#x60; for a task plan&#39;s sub-answers. | [optional] 
**task_plan** | [**TaskPlan**](TaskPlan.md) |  | [optional] 
**sub_answers** | [**List[SubAnswer]**](SubAnswer.md) | Each sub-question&#39;s or each part&#39;s answer, for task plans and compound questions. | [optional] 
**degraded_sources** | **List[str]** | Sources that failed or came back empty when &#x60;partial&#x60; is true. | [optional] 
**fallback** | **bool** | True when a Tier-2 result was found but not used, and a later tier or mode produced this answer instead. Absent when nothing was dropped. | [optional] 
**fallback_reason** | [**FallbackReason**](FallbackReason.md) |  | [optional] 
**dropped_result** | [**DroppedResult**](DroppedResult.md) |  | [optional] 

## Example

```python
from coa_data_layer_server.models.query_result import QueryResult

# TODO update the JSON string below
json = "{}"
# create an instance of QueryResult from a JSON string
query_result_instance = QueryResult.from_json(json)
# print the JSON string representation of the object
print(QueryResult.to_json())

# convert the object into a dict
query_result_dict = query_result_instance.to_dict()
# create an instance of QueryResult from a dict
query_result_from_dict = QueryResult.from_dict(query_result_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


