# StudioLabel

One label of a term.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**value** | **str** | Label text. | 
**lang** | **str** | Language tag; absent for a plain label. | [optional] 

## Example

```python
from coa_control_plane_server.models.studio_label import StudioLabel

# TODO update the JSON string below
json = "{}"
# create an instance of StudioLabel from a JSON string
studio_label_instance = StudioLabel.from_json(json)
# print the JSON string representation of the object
print(StudioLabel.to_json())

# convert the object into a dict
studio_label_dict = studio_label_instance.to_dict()
# create an instance of StudioLabel from a dict
studio_label_from_dict = StudioLabel.from_dict(studio_label_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


