# ApplyStudioChangeSetRequestContent


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**expected_revision** | **float** | The revision on screen. | 
**op_indexes** | **List[float]** | The ops to apply; all of them when absent. | [optional] 

## Example

```python
from coa_control_plane_server.models.apply_studio_change_set_request_content import ApplyStudioChangeSetRequestContent

# TODO update the JSON string below
json = "{}"
# create an instance of ApplyStudioChangeSetRequestContent from a JSON string
apply_studio_change_set_request_content_instance = ApplyStudioChangeSetRequestContent.from_json(json)
# print the JSON string representation of the object
print(ApplyStudioChangeSetRequestContent.to_json())

# convert the object into a dict
apply_studio_change_set_request_content_dict = apply_studio_change_set_request_content_instance.to_dict()
# create an instance of ApplyStudioChangeSetRequestContent from a dict
apply_studio_change_set_request_content_from_dict = ApplyStudioChangeSetRequestContent.from_dict(apply_studio_change_set_request_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


