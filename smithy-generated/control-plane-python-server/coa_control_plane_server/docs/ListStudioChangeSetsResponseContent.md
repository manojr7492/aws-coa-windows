# ListStudioChangeSetsResponseContent

Standard pagination output

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**next_token** | **str** | Opaque token for fetching the next page; absent when there are no more results. | [optional] 
**revision** | **float** | Current revision of the draft. On every page. | 
**change_sets** | [**List[StudioChangeSet]**](StudioChangeSet.md) | This page of change sets, oldest first. | 

## Example

```python
from coa_control_plane_server.models.list_studio_change_sets_response_content import ListStudioChangeSetsResponseContent

# TODO update the JSON string below
json = "{}"
# create an instance of ListStudioChangeSetsResponseContent from a JSON string
list_studio_change_sets_response_content_instance = ListStudioChangeSetsResponseContent.from_json(json)
# print the JSON string representation of the object
print(ListStudioChangeSetsResponseContent.to_json())

# convert the object into a dict
list_studio_change_sets_response_content_dict = list_studio_change_sets_response_content_instance.to_dict()
# create an instance of ListStudioChangeSetsResponseContent from a dict
list_studio_change_sets_response_content_from_dict = ListStudioChangeSetsResponseContent.from_dict(list_studio_change_sets_response_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


