# EvaluateGroupBy

One group-by entry: a field, and a grain when the field is a time field.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**var_field** | **str** | Field reference, &#x60;dataset.field&#x60;. | 
**grain** | [**TimeGrain**](TimeGrain.md) |  | [optional] 

## Example

```python
from coa_control_plane_server.models.evaluate_group_by import EvaluateGroupBy

# TODO update the JSON string below
json = "{}"
# create an instance of EvaluateGroupBy from a JSON string
evaluate_group_by_instance = EvaluateGroupBy.from_json(json)
# print the JSON string representation of the object
print(EvaluateGroupBy.to_json())

# convert the object into a dict
evaluate_group_by_dict = evaluate_group_by_instance.to_dict()
# create an instance of EvaluateGroupBy from a dict
evaluate_group_by_from_dict = EvaluateGroupBy.from_dict(evaluate_group_by_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


