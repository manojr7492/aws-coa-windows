# CreateRuleRequestContent


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**name** | **str** | Human-readable, namespace-unique name. | 
**kind** | [**RuleKind**](RuleKind.md) |  | 
**class_uri** | **str** | Ontology class URI the Rule targets. | [optional] 
**var_property** | **str** | Ontology property the Rule applies to. | [optional] 
**description** | **str** | Human-readable description of what the Rule enforces. | [optional] 
**spec** | **object** | Opaque per-kind spec (PropertyConstraint JSON or rule spec). | [optional] 
**turtle** | **str** | Raw SHACL Turtle for an advanced hand-authored Rule. | [optional] 
**status** | [**RuleStatus**](RuleStatus.md) |  | [optional] 
**client_token** | **str** | Optional idempotency token. A retry with the same token + parameters within 24 hours returns the original result instead of duplicating. | [optional] 

## Example

```python
from coa_control_plane_server.models.create_rule_request_content import CreateRuleRequestContent

# TODO update the JSON string below
json = "{}"
# create an instance of CreateRuleRequestContent from a JSON string
create_rule_request_content_instance = CreateRuleRequestContent.from_json(json)
# print the JSON string representation of the object
print(CreateRuleRequestContent.to_json())

# convert the object into a dict
create_rule_request_content_dict = create_rule_request_content_instance.to_dict()
# create an instance of CreateRuleRequestContent from a dict
create_rule_request_content_from_dict = CreateRuleRequestContent.from_dict(create_rule_request_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


