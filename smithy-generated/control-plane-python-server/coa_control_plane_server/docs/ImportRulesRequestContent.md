# ImportRulesRequestContent


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**s3_key** | **str** | S3 key returned by GetRuleUploadUrl. | 
**client_token** | **str** | Optional idempotency token for safe retries. | [optional] 

## Example

```python
from coa_control_plane_server.models.import_rules_request_content import ImportRulesRequestContent

# TODO update the JSON string below
json = "{}"
# create an instance of ImportRulesRequestContent from a JSON string
import_rules_request_content_instance = ImportRulesRequestContent.from_json(json)
# print the JSON string representation of the object
print(ImportRulesRequestContent.to_json())

# convert the object into a dict
import_rules_request_content_dict = import_rules_request_content_instance.to_dict()
# create an instance of ImportRulesRequestContent from a dict
import_rules_request_content_from_dict = ImportRulesRequestContent.from_dict(import_rules_request_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


