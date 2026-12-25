# EvaluateGroup

One group of an answer.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**key** | **object** | The group key: a value, or one value per group-by entry. | 
**value** | **object** | The group&#39;s value: a decimal string, an integer count, or an average. | 

## Example

```python
from coa_control_plane_server.models.evaluate_group import EvaluateGroup

# TODO update the JSON string below
json = "{}"
# create an instance of EvaluateGroup from a JSON string
evaluate_group_instance = EvaluateGroup.from_json(json)
# print the JSON string representation of the object
print(EvaluateGroup.to_json())

# convert the object into a dict
evaluate_group_dict = evaluate_group_instance.to_dict()
# create an instance of EvaluateGroup from a dict
evaluate_group_from_dict = EvaluateGroup.from_dict(evaluate_group_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


