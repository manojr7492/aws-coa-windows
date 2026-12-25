# GetRuleUploadUrlRequestContent


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**filename** | **str** | Original filename (used to derive the S3 key + content type). | 

## Example

```python
from coa_control_plane_server.models.get_rule_upload_url_request_content import GetRuleUploadUrlRequestContent

# TODO update the JSON string below
json = "{}"
# create an instance of GetRuleUploadUrlRequestContent from a JSON string
get_rule_upload_url_request_content_instance = GetRuleUploadUrlRequestContent.from_json(json)
# print the JSON string representation of the object
print(GetRuleUploadUrlRequestContent.to_json())

# convert the object into a dict
get_rule_upload_url_request_content_dict = get_rule_upload_url_request_content_instance.to_dict()
# create an instance of GetRuleUploadUrlRequestContent from a dict
get_rule_upload_url_request_content_from_dict = GetRuleUploadUrlRequestContent.from_dict(get_rule_upload_url_request_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


