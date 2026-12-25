# ListStudioHistoryResponseContent

Standard pagination output

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**next_token** | **str** | Opaque token for fetching the next page; absent when there are no more results. | [optional] 
**revision** | **float** | Current revision. On every page. | 
**entries** | [**List[StudioHistoryEntry]**](StudioHistoryEntry.md) | This page of entries, newest first. | 
**can_undo** | **bool** | True when undo would revert a change set. On every page. | 
**can_redo** | **bool** | True when redo would apply an undone change set. On every page. | 

## Example

```python
from coa_control_plane_server.models.list_studio_history_response_content import ListStudioHistoryResponseContent

# TODO update the JSON string below
json = "{}"
# create an instance of ListStudioHistoryResponseContent from a JSON string
list_studio_history_response_content_instance = ListStudioHistoryResponseContent.from_json(json)
# print the JSON string representation of the object
print(ListStudioHistoryResponseContent.to_json())

# convert the object into a dict
list_studio_history_response_content_dict = list_studio_history_response_content_instance.to_dict()
# create an instance of ListStudioHistoryResponseContent from a dict
list_studio_history_response_content_from_dict = ListStudioHistoryResponseContent.from_dict(list_studio_history_response_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


