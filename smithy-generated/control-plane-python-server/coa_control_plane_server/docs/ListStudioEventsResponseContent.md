# ListStudioEventsResponseContent


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**events** | [**List[StudioChatEvent]**](StudioChatEvent.md) | Events, oldest first. | 
**last_seq** | **float** | Seq of the newest event of the chat. | 
**more** | **bool** | True when more events follow the ones returned; ask again after the last seq. | 
**turn** | [**StudioTurn**](StudioTurn.md) |  | [optional] 

## Example

```python
from coa_control_plane_server.models.list_studio_events_response_content import ListStudioEventsResponseContent

# TODO update the JSON string below
json = "{}"
# create an instance of ListStudioEventsResponseContent from a JSON string
list_studio_events_response_content_instance = ListStudioEventsResponseContent.from_json(json)
# print the JSON string representation of the object
print(ListStudioEventsResponseContent.to_json())

# convert the object into a dict
list_studio_events_response_content_dict = list_studio_events_response_content_instance.to_dict()
# create an instance of ListStudioEventsResponseContent from a dict
list_studio_events_response_content_from_dict = ListStudioEventsResponseContent.from_dict(list_studio_events_response_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


