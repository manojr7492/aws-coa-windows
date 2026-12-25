# InferRulesRequestContent


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**client_token** | **str** | Optional idempotency token for safe retries. | [optional] 

## Example

```python
from coa_control_plane_server.models.infer_rules_request_content import InferRulesRequestContent

# TODO update the JSON string below
json = "{}"
# create an instance of InferRulesRequestContent from a JSON string
infer_rules_request_content_instance = InferRulesRequestContent.from_json(json)
# print the JSON string representation of the object
print(InferRulesRequestContent.to_json())

# convert the object into a dict
infer_rules_request_content_dict = infer_rules_request_content_instance.to_dict()
# create an instance of InferRulesRequestContent from a dict
infer_rules_request_content_from_dict = InferRulesRequestContent.from_dict(infer_rules_request_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


