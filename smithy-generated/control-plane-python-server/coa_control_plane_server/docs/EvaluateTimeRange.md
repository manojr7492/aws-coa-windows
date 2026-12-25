# EvaluateTimeRange

A time range: an explicit `[start, end)`, or a relative period.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**start** | **str** | Inclusive start, an ISO 8601 date or date-time. | [optional] 
**end** | **str** | Exclusive end, an ISO 8601 date or date-time. | [optional] 
**period** | **str** | A relative period, e.g. &#x60;LAST_MONTH&#x60;. | [optional] 
**base_period** | **str** | The period a relative comparison is taken against. | [optional] 
**reference** | **str** | The reference instant relative periods resolve from. | [optional] 
**calendar** | **str** | The calendar relative periods use. | [optional] 

## Example

```python
from coa_control_plane_server.models.evaluate_time_range import EvaluateTimeRange

# TODO update the JSON string below
json = "{}"
# create an instance of EvaluateTimeRange from a JSON string
evaluate_time_range_instance = EvaluateTimeRange.from_json(json)
# print the JSON string representation of the object
print(EvaluateTimeRange.to_json())

# convert the object into a dict
evaluate_time_range_dict = evaluate_time_range_instance.to_dict()
# create an instance of EvaluateTimeRange from a dict
evaluate_time_range_from_dict = EvaluateTimeRange.from_dict(evaluate_time_range_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


