# ApplyStudioChangesRequestContent


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**ops** | **List[object]** | Ops, applied in order (at most 100). | 
**expected_revision** | **float** | The revision the change set was made against. | 
**dry_run** | **bool** | Compute the result and store nothing. | [optional] 

## Example

```python
from coa_control_plane_server.models.apply_studio_changes_request_content import ApplyStudioChangesRequestContent

# TODO update the JSON string below
json = "{}"
# create an instance of ApplyStudioChangesRequestContent from a JSON string
apply_studio_changes_request_content_instance = ApplyStudioChangesRequestContent.from_json(json)
# print the JSON string representation of the object
print(ApplyStudioChangesRequestContent.to_json())

# convert the object into a dict
apply_studio_changes_request_content_dict = apply_studio_changes_request_content_instance.to_dict()
# create an instance of ApplyStudioChangesRequestContent from a dict
apply_studio_changes_request_content_from_dict = ApplyStudioChangesRequestContent.from_dict(apply_studio_changes_request_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


