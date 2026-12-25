# DraftRuleRequestContent


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**description** | **str** | The plain-language description to turn into a Rule. | 
**class_uri** | **str** | Optional target class URI to anchor the generated shape. | [optional] 
**var_property** | **str** | Optional target property for a single-property draft. | [optional] 

## Example

```python
from coa_control_plane_server.models.draft_rule_request_content import DraftRuleRequestContent

# TODO update the JSON string below
json = "{}"
# create an instance of DraftRuleRequestContent from a JSON string
draft_rule_request_content_instance = DraftRuleRequestContent.from_json(json)
# print the JSON string representation of the object
print(DraftRuleRequestContent.to_json())

# convert the object into a dict
draft_rule_request_content_dict = draft_rule_request_content_instance.to_dict()
# create an instance of DraftRuleRequestContent from a dict
draft_rule_request_content_from_dict = DraftRuleRequestContent.from_dict(draft_rule_request_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


