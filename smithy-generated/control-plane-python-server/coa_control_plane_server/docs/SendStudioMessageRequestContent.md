# SendStudioMessageRequestContent


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**text** | **str** | The message (1-4000 characters once leading and trailing white space is removed). | 
**selection** | **List[str]** | IRIs selected in the graph that the message is about (at most 20); the ones the draft does not declare are dropped. | [optional] 
**client_token** | **str** | Optional idempotency token. A retry within 24 hours with the same token and the same message returns the original turn instead of starting a second one when the governed metrics are hidden from the caller now as they were from that turn, or shown now as they were then; otherwise, as with a different message, it is rejected with a 409. After 24 hours the token starts a new turn. | [optional] 

## Example

```python
from coa_control_plane_server.models.send_studio_message_request_content import SendStudioMessageRequestContent

# TODO update the JSON string below
json = "{}"
# create an instance of SendStudioMessageRequestContent from a JSON string
send_studio_message_request_content_instance = SendStudioMessageRequestContent.from_json(json)
# print the JSON string representation of the object
print(SendStudioMessageRequestContent.to_json())

# convert the object into a dict
send_studio_message_request_content_dict = send_studio_message_request_content_instance.to_dict()
# create an instance of SendStudioMessageRequestContent from a dict
send_studio_message_request_content_from_dict = SendStudioMessageRequestContent.from_dict(send_studio_message_request_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


