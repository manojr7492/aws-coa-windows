# BreakingMetricsConflictDetail

The `detail` of a `BreakingMetricsConflictError`.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**message** | **str** | Human-readable description of the refusal. | 
**breaking_metrics** | [**List[BreakingMetric]**](BreakingMetric.md) | The governed metrics the deployment would break, each with the class the version no longer contains. Empty for a caller whose grant declares &#x60;allowedMetrics&#x60;; see &#x60;breakingMetricsHidden&#x60;. | 
**breaking_metrics_hidden** | **bool** | True when the caller&#39;s grant declares &#x60;allowedMetrics&#x60;: the refusal then names no metric and gives no count. Acknowledging needs every metric id, so such a caller cannot deploy past them. Absent otherwise. | [optional] 

## Example

```python
from coa_control_plane_server.models.breaking_metrics_conflict_detail import BreakingMetricsConflictDetail

# TODO update the JSON string below
json = "{}"
# create an instance of BreakingMetricsConflictDetail from a JSON string
breaking_metrics_conflict_detail_instance = BreakingMetricsConflictDetail.from_json(json)
# print the JSON string representation of the object
print(BreakingMetricsConflictDetail.to_json())

# convert the object into a dict
breaking_metrics_conflict_detail_dict = breaking_metrics_conflict_detail_instance.to_dict()
# create an instance of BreakingMetricsConflictDetail from a dict
breaking_metrics_conflict_detail_from_dict = BreakingMetricsConflictDetail.from_dict(breaking_metrics_conflict_detail_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


