# PreviewStudioChangeSetResponseContent


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**revision** | **float** | Revision the ops were run on. | 
**change_set_id** | **str** | Change set id. | 
**op_indexes** | **List[float]** | The ops run, ascending. | 
**applies** | **bool** | True when the ops apply to the current revision. | 
**error** | [**StudioPreviewError**](StudioPreviewError.md) |  | [optional] 
**warnings** | **List[str]** | Warnings of the dry run. | 
**created** | **List[str]** | IRIs the ops would mint. | 
**diff** | **object** | Added, removed and changed IRIs per kind; absent when the ops do not apply. | [optional] 
**graph** | [**StudioPreviewGraph**](StudioPreviewGraph.md) |  | [optional] 

## Example

```python
from coa_control_plane_server.models.preview_studio_change_set_response_content import PreviewStudioChangeSetResponseContent

# TODO update the JSON string below
json = "{}"
# create an instance of PreviewStudioChangeSetResponseContent from a JSON string
preview_studio_change_set_response_content_instance = PreviewStudioChangeSetResponseContent.from_json(json)
# print the JSON string representation of the object
print(PreviewStudioChangeSetResponseContent.to_json())

# convert the object into a dict
preview_studio_change_set_response_content_dict = preview_studio_change_set_response_content_instance.to_dict()
# create an instance of PreviewStudioChangeSetResponseContent from a dict
preview_studio_change_set_response_content_from_dict = PreviewStudioChangeSetResponseContent.from_dict(preview_studio_change_set_response_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


