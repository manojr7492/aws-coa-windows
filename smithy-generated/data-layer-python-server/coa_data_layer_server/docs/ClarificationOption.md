# ClarificationOption

One meaning of an ambiguous question.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **str** | Identifier of the option within its clarification. | 
**label** | **str** | Short text shown to the user. | 
**query** | **str** | The original question reworded to this meaning. A client that offers the option sends this as &#x60;query&#x60; in the reply. | 

## Example

```python
from coa_data_layer_server.models.clarification_option import ClarificationOption

# TODO update the JSON string below
json = "{}"
# create an instance of ClarificationOption from a JSON string
clarification_option_instance = ClarificationOption.from_json(json)
# print the JSON string representation of the object
print(ClarificationOption.to_json())

# convert the object into a dict
clarification_option_dict = clarification_option_instance.to_dict()
# create an instance of ClarificationOption from a dict
clarification_option_from_dict = ClarificationOption.from_dict(clarification_option_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


