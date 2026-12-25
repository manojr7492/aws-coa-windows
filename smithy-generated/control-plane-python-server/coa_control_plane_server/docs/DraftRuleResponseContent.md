# DraftRuleResponseContent


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**turtle** | **str** | The generated SHACL Turtle for the drafted Rule (editable by caller). | [optional] 
**spec** | **object** | Opaque generated spec (PropertyConstraint / rule spec JSON). | [optional] 
**enforceable** | **bool** | Whether the draft compiled to an enforceable (automatic) Rule. | [optional] 
**model_id** | **str** | Bedrock model id that drafted the Rule (echoed for the review trail). | [optional] 
**warnings** | **List[str]** | Non-fatal warnings (e.g. advisory-only / needs target class). | [optional] 

## Example

```python
from coa_control_plane_server.models.draft_rule_response_content import DraftRuleResponseContent

# TODO update the JSON string below
json = "{}"
# create an instance of DraftRuleResponseContent from a JSON string
draft_rule_response_content_instance = DraftRuleResponseContent.from_json(json)
# print the JSON string representation of the object
print(DraftRuleResponseContent.to_json())

# convert the object into a dict
draft_rule_response_content_dict = draft_rule_response_content_instance.to_dict()
# create an instance of DraftRuleResponseContent from a dict
draft_rule_response_content_from_dict = DraftRuleResponseContent.from_dict(draft_rule_response_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


