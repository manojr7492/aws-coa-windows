# BreakingMetricsConflictErrorResponseContent

Returned with HTTP 409 by `DeployOntologyVersion` when governed metrics would break and the request did not acknowledge every one of them. The engine sends it in its FastAPI error wrapper, so the fields are under `detail`: `{\"detail\": {\"message\": \"...\", \"breakingMetrics\": [...]}}`. Deploy again with every one of their `metricId`s in `acknowledgedBreakingMetrics`.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**detail** | [**BreakingMetricsConflictDetail**](BreakingMetricsConflictDetail.md) |  | 

## Example

```python
from coa_control_plane_server.models.breaking_metrics_conflict_error_response_content import BreakingMetricsConflictErrorResponseContent

# TODO update the JSON string below
json = "{}"
# create an instance of BreakingMetricsConflictErrorResponseContent from a JSON string
breaking_metrics_conflict_error_response_content_instance = BreakingMetricsConflictErrorResponseContent.from_json(json)
# print the JSON string representation of the object
print(BreakingMetricsConflictErrorResponseContent.to_json())

# convert the object into a dict
breaking_metrics_conflict_error_response_content_dict = breaking_metrics_conflict_error_response_content_instance.to_dict()
# create an instance of BreakingMetricsConflictErrorResponseContent from a dict
breaking_metrics_conflict_error_response_content_from_dict = BreakingMetricsConflictErrorResponseContent.from_dict(breaking_metrics_conflict_error_response_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


