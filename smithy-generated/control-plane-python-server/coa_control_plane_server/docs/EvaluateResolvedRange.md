# EvaluateResolvedRange

The half-open range an answer covers.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**start** | **str** | Inclusive start. | 
**end** | **str** | Exclusive end. | 

## Example

```python
from coa_control_plane_server.models.evaluate_resolved_range import EvaluateResolvedRange

# TODO update the JSON string below
json = "{}"
# create an instance of EvaluateResolvedRange from a JSON string
evaluate_resolved_range_instance = EvaluateResolvedRange.from_json(json)
# print the JSON string representation of the object
print(EvaluateResolvedRange.to_json())

# convert the object into a dict
evaluate_resolved_range_dict = evaluate_resolved_range_instance.to_dict()
# create an instance of EvaluateResolvedRange from a dict
evaluate_resolved_range_from_dict = EvaluateResolvedRange.from_dict(evaluate_resolved_range_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


