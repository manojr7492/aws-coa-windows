# GetRuleUploadUrlResponseContent


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**upload_url** | **str** | Presigned PUT URL to upload the source file to. | 
**s3_key** | **str** | S3 key to pass back to ImportRules after a successful upload. | 

## Example

```python
from coa_control_plane_server.models.get_rule_upload_url_response_content import GetRuleUploadUrlResponseContent

# TODO update the JSON string below
json = "{}"
# create an instance of GetRuleUploadUrlResponseContent from a JSON string
get_rule_upload_url_response_content_instance = GetRuleUploadUrlResponseContent.from_json(json)
# print the JSON string representation of the object
print(GetRuleUploadUrlResponseContent.to_json())

# convert the object into a dict
get_rule_upload_url_response_content_dict = get_rule_upload_url_response_content_instance.to_dict()
# create an instance of GetRuleUploadUrlResponseContent from a dict
get_rule_upload_url_response_content_from_dict = GetRuleUploadUrlResponseContent.from_dict(get_rule_upload_url_response_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


