# UndoStudioChangeRequestContent


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**expected_revision** | **float** | The revision on screen. | 

## Example

```python
from coa_control_plane_server.models.undo_studio_change_request_content import UndoStudioChangeRequestContent

# TODO update the JSON string below
json = "{}"
# create an instance of UndoStudioChangeRequestContent from a JSON string
undo_studio_change_request_content_instance = UndoStudioChangeRequestContent.from_json(json)
# print the JSON string representation of the object
print(UndoStudioChangeRequestContent.to_json())

# convert the object into a dict
undo_studio_change_request_content_dict = undo_studio_change_request_content_instance.to_dict()
# create an instance of UndoStudioChangeRequestContent from a dict
undo_studio_change_request_content_from_dict = UndoStudioChangeRequestContent.from_dict(undo_studio_change_request_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


