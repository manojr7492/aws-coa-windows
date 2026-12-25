# EvaluateWarning

One advisory note: its code, the metric it is about, and a plain-English message.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**code** | **str** | The note&#39;s code, for example &#x60;shadowed_metric&#x60;. | 
**metric** | **str** | The name of the metric the note is about, as the call named it. | 
**message** | **str** | A plain-English sentence saying what the note means for the caller. | 

## Example

```python
from coa_control_plane_server.models.evaluate_warning import EvaluateWarning

# TODO update the JSON string below
json = "{}"
# create an instance of EvaluateWarning from a JSON string
evaluate_warning_instance = EvaluateWarning.from_json(json)
# print the JSON string representation of the object
print(EvaluateWarning.to_json())

# convert the object into a dict
evaluate_warning_dict = evaluate_warning_instance.to_dict()
# create an instance of EvaluateWarning from a dict
evaluate_warning_from_dict = EvaluateWarning.from_dict(evaluate_warning_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


