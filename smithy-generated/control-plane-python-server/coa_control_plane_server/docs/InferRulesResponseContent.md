# InferRulesResponseContent


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**job_id** | **str** | Handle of the started inference job. | 
**status** | **str** | Initial job status (pending). | 

## Example

```python
from coa_control_plane_server.models.infer_rules_response_content import InferRulesResponseContent

# TODO update the JSON string below
json = "{}"
# create an instance of InferRulesResponseContent from a JSON string
infer_rules_response_content_instance = InferRulesResponseContent.from_json(json)
# print the JSON string representation of the object
print(InferRulesResponseContent.to_json())

# convert the object into a dict
infer_rules_response_content_dict = infer_rules_response_content_instance.to_dict()
# create an instance of InferRulesResponseContent from a dict
infer_rules_response_content_from_dict = InferRulesResponseContent.from_dict(infer_rules_response_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


