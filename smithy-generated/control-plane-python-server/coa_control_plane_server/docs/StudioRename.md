# StudioRename

A class or property an accept would rename or merge away.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**from_iri** | **str** | IRI in the base version. | 
**to_iri** | **str** | IRI in the draft. | 
**kind** | [**StudioRenameKind**](StudioRenameKind.md) |  | 

## Example

```python
from coa_control_plane_server.models.studio_rename import StudioRename

# TODO update the JSON string below
json = "{}"
# create an instance of StudioRename from a JSON string
studio_rename_instance = StudioRename.from_json(json)
# print the JSON string representation of the object
print(StudioRename.to_json())

# convert the object into a dict
studio_rename_dict = studio_rename_instance.to_dict()
# create an instance of StudioRename from a dict
studio_rename_from_dict = StudioRename.from_dict(studio_rename_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


