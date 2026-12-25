# StudioRuleAttribute

An attribute whose values a rule checks against a datatype other than the attribute's range in the draft.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**iri** | **str** | The attribute&#39;s IRI. | 
**label** | **str** | Its label. | 
**datatype** | **str** | The datatype the rule checks its values against. | 
**range** | **str** | Its range in the draft. | 

## Example

```python
from coa_control_plane_server.models.studio_rule_attribute import StudioRuleAttribute

# TODO update the JSON string below
json = "{}"
# create an instance of StudioRuleAttribute from a JSON string
studio_rule_attribute_instance = StudioRuleAttribute.from_json(json)
# print the JSON string representation of the object
print(StudioRuleAttribute.to_json())

# convert the object into a dict
studio_rule_attribute_dict = studio_rule_attribute_instance.to_dict()
# create an instance of StudioRuleAttribute from a dict
studio_rule_attribute_from_dict = StudioRuleAttribute.from_dict(studio_rule_attribute_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


