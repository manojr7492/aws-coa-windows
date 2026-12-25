# StudioMessage

A sentence as its stable code and the values it names.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**code** | **str** | The code. | 
**params** | **Dict[str, str]** | The values a coded sentence names, by placeholder: labels and IRI tails of terms (a class&#39;s label is followed by its IRI in parentheses when another class has the same label), version and revision numbers, counts, all as text. At most 10. | 

## Example

```python
from coa_control_plane_server.models.studio_message import StudioMessage

# TODO update the JSON string below
json = "{}"
# create an instance of StudioMessage from a JSON string
studio_message_instance = StudioMessage.from_json(json)
# print the JSON string representation of the object
print(StudioMessage.to_json())

# convert the object into a dict
studio_message_dict = studio_message_instance.to_dict()
# create an instance of StudioMessage from a dict
studio_message_from_dict = StudioMessage.from_dict(studio_message_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


