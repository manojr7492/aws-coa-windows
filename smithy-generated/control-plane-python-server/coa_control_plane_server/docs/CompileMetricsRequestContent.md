# CompileMetricsRequestContent

The members of one structured call over a namespace's governed metrics: what EvaluateMetrics answers and CompileMetrics compiles. Shared, so the two operations always take the same call.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**entity** | **str** | Governed entity whose members the call reads, by entity name. | 
**segments** | [**List[EvaluateSegment]**](EvaluateSegment.md) | Segments that select the members, each with its bound parameters: one flat group of at most the server&#39;s segment limit (8 by default, configurable). Beyond it the call is refused &#x60;unsupported_composition&#x60; (a profile limit) with 0 answer executions. | [optional] 
**metrics** | **List[str]** | Metrics to evaluate, by metric name. Omit with &#x60;read: count&#x60; to count members. | [optional] 
**read** | [**EvaluateRead**](EvaluateRead.md) |  | [optional] 
**group_by** | [**List[EvaluateGroupBy]**](EvaluateGroupBy.md) | Fields to group by, each optionally at a time grain. | [optional] 
**filters** | [**List[EvaluateFilter]**](EvaluateFilter.md) | Query-time filters on fields the metric declares filterable. | [optional] 
**time_range** | [**EvaluateTimeRange**](EvaluateTimeRange.md) |  | [optional] 
**order_by** | **List[str]** | Reserved. Declared so a caller can see it; refused until it is served. | [optional] 
**limit** | **float** | Reserved. Declared so a caller can see it; refused until it is served. | [optional] 
**max_members** | **float** | The most members a &#x60;members&#x60; read returns; more is refused, never truncated silently. | [optional] 
**expected_metric_revisions** | **Dict[str, float]** | Object name to the revision a caller expects it to be at. | [optional] 
**segment_logic** | [**EvaluateSegmentLogic**](EvaluateSegmentLogic.md) |  | [optional] 
**segment_groups** | [**List[EvaluateSegmentGroup]**](EvaluateSegmentGroup.md) | Bracketed groups of segments: each group combines its own segments with its own logic, and &#x60;segmentLogic&#x60; combines the call&#39;s segments and its groups. One level only. A group needs at least two segments and a logic other than the call&#39;s, beside at least one other segment or group; the segment limit counts every segment. Refused &#x60;unsupported_feature&#x60; with 0 answer executions until the answering route serves groups. | [optional] 

## Example

```python
from coa_control_plane_server.models.compile_metrics_request_content import CompileMetricsRequestContent

# TODO update the JSON string below
json = "{}"
# create an instance of CompileMetricsRequestContent from a JSON string
compile_metrics_request_content_instance = CompileMetricsRequestContent.from_json(json)
# print the JSON string representation of the object
print(CompileMetricsRequestContent.to_json())

# convert the object into a dict
compile_metrics_request_content_dict = compile_metrics_request_content_instance.to_dict()
# create an instance of CompileMetricsRequestContent from a dict
compile_metrics_request_content_from_dict = CompileMetricsRequestContent.from_dict(compile_metrics_request_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


