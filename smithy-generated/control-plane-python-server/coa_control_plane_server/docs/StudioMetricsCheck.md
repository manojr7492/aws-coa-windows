# StudioMetricsCheck

The governed metrics the draft would break.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**breaking** | [**List[BreakingMetric]**](BreakingMetric.md) | Breaking metrics. Empty for a caller whose grant declares &#x60;allowedMetrics&#x60;; see &#x60;hidden&#x60;. | [optional] 
**hidden** | **bool** | True when the draft would break governed metrics that the caller&#39;s grant does not show; they are not in &#x60;breaking&#x60;, and no count is given. Absent otherwise. | [optional] 
**error** | **str** | Why the section could not be checked; absent when it was. | [optional] 
**error_code** | **str** | The code of &#x60;error&#x60;, &#x60;METRICS_UNCHECKED&#x60;; absent when it was checked. | [optional] 

## Example

```python
from coa_control_plane_server.models.studio_metrics_check import StudioMetricsCheck

# TODO update the JSON string below
json = "{}"
# create an instance of StudioMetricsCheck from a JSON string
studio_metrics_check_instance = StudioMetricsCheck.from_json(json)
# print the JSON string representation of the object
print(StudioMetricsCheck.to_json())

# convert the object into a dict
studio_metrics_check_dict = studio_metrics_check_instance.to_dict()
# create an instance of StudioMetricsCheck from a dict
studio_metrics_check_from_dict = StudioMetricsCheck.from_dict(studio_metrics_check_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


