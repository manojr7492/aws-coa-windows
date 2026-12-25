# SendStudioMessageResponseContent


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**turn_id** | **str** | The turn that answers the message. | 
**seq** | **float** | Seq of the message&#39;s event. | 

## Example

```python
from coa_control_plane_server.models.send_studio_message_response_content import SendStudioMessageResponseContent

# TODO update the JSON string below
json = "{}"
# create an instance of SendStudioMessageResponseContent from a JSON string
send_studio_message_response_content_instance = SendStudioMessageResponseContent.from_json(json)
# print the JSON string representation of the object
print(SendStudioMessageResponseContent.to_json())

# convert the object into a dict
send_studio_message_response_content_dict = send_studio_message_response_content_instance.to_dict()
# create an instance of SendStudioMessageResponseContent from a dict
send_studio_message_response_content_from_dict = SendStudioMessageResponseContent.from_dict(send_studio_message_response_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


