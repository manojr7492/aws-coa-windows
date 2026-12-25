# StudioPreviewError

Why the selected ops of a change set do not apply.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**message** | **str** | What failed. | 
**op_index** | **float** | Index of the op that failed, in the change set. | 

## Example

```python
from coa_control_plane_server.models.studio_preview_error import StudioPreviewError

# TODO update the JSON string below
json = "{}"
# create an instance of StudioPreviewError from a JSON string
studio_preview_error_instance = StudioPreviewError.from_json(json)
# print the JSON string representation of the object
print(StudioPreviewError.to_json())

# convert the object into a dict
studio_preview_error_dict = studio_preview_error_instance.to_dict()
# create an instance of StudioPreviewError from a dict
studio_preview_error_from_dict = StudioPreviewError.from_dict(studio_preview_error_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


