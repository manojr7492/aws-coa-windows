# EvaluateMetricsResponseContent

The answer to an EvaluateMetrics call, or its typed refusal.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**status** | [**EvaluateStatus**](EvaluateStatus.md) |  | 
**code** | **str** | The refusal code when &#x60;status&#x60; is &#x60;refused&#x60;, e.g. &#x60;undeclared_field&#x60;. | [optional] 
**message** | **str** | For some refusals, e.g. &#x60;graph_source_unusable&#x60;: a plain-English reason that names the source and the fix. Optional; a client that does not read it still has &#x60;code&#x60;. | [optional] 
**value** | **object** | The ungrouped value: a decimal string, an integer count (a string beyond 2^53 - 1), or an average &#x60;{avg, sum, count}&#x60;. | [optional] 
**groups** | [**List[EvaluateGroup]**](EvaluateGroup.md) | The grouped values, one per group key. | [optional] 
**overlap** | **bool** | True when a member falls in more than one group. | [optional] 
**grain** | **str** | The time grain the answer is bucketed at, when grouped by time. | [optional] 
**resolved_range** | [**EvaluateResolvedRange**](EvaluateResolvedRange.md) |  | [optional] 
**answer_executions** | **float** | How many queries were executed to answer (0 when refused before execution). | 
**query** | **str** | The compiled statement that answered, for inspection, when the backend reports it. | [optional] 
**profile_version** | **str** | For a profile-limit refusal (&#x60;unsupported_read&#x60;, &#x60;unsupported_composition&#x60;): the version of the profile that imposed the limit. A later profile may serve the call. | [optional] 
**remote_cancellation** | **str** | For a &#x60;timeout&#x60; refusal: &#x60;observed&#x60; when the engine confirmed the remote statement was cancelled, otherwise &#x60;unproven&#x60;. | [optional] 
**members** | **List[object]** | The selected members, for a &#x60;members&#x60; read. | [optional] 
**columns** | [**List[EvaluateColumn]**](EvaluateColumn.md) | For a measure read: the columns of &#x60;rows&#x60;, the dimension first when grouped, then the measure. Absent on a &#x60;members&#x60; or &#x60;count&#x60; read, whose shape is unchanged. | [optional] 
**rows** | **List[List[object]]** | For a measure read: one row per answer (per group when grouped), its cells in &#x60;columns&#x60;&#39; order and types, decimals as exact decimal strings and counts as integers (strings beyond 2^53 - 1), as in &#x60;value&#x60;. | [optional] 
**warnings** | [**List[EvaluateWarning]**](EvaluateWarning.md) | Advisory notes on an answered call; the answer is unchanged. &#x60;shadowed_metric&#x60;: the metric store also holds a metric of a named metric&#39;s name (a pair an earlier build could store), and GetMetric shows that copy. | [optional] 

## Example

```python
from coa_control_plane_server.models.evaluate_metrics_response_content import EvaluateMetricsResponseContent

# TODO update the JSON string below
json = "{}"
# create an instance of EvaluateMetricsResponseContent from a JSON string
evaluate_metrics_response_content_instance = EvaluateMetricsResponseContent.from_json(json)
# print the JSON string representation of the object
print(EvaluateMetricsResponseContent.to_json())

# convert the object into a dict
evaluate_metrics_response_content_dict = evaluate_metrics_response_content_instance.to_dict()
# create an instance of EvaluateMetricsResponseContent from a dict
evaluate_metrics_response_content_from_dict = EvaluateMetricsResponseContent.from_dict(evaluate_metrics_response_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


