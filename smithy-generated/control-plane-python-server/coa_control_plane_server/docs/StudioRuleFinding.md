# StudioRuleFinding

A rule of Governance > Rules that names terms the draft removed or renamed, or checks a datatype other than the attribute's range.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**rule_id** | **str** | Rule id. | 
**name** | **str** | Rule name. | 
**terms** | [**List[StudioRuleTerm]**](StudioRuleTerm.md) | The terms it names that the draft removed (&#x60;removed&#x60;), or renamed or merged (&#x60;renamed&#x60;). | [optional] 
**attributes** | [**List[StudioRuleAttribute]**](StudioRuleAttribute.md) | The attributes whose values it checks against a datatype other than their range (&#x60;datatypes&#x60;). | [optional] 

## Example

```python
from coa_control_plane_server.models.studio_rule_finding import StudioRuleFinding

# TODO update the JSON string below
json = "{}"
# create an instance of StudioRuleFinding from a JSON string
studio_rule_finding_instance = StudioRuleFinding.from_json(json)
# print the JSON string representation of the object
print(StudioRuleFinding.to_json())

# convert the object into a dict
studio_rule_finding_dict = studio_rule_finding_instance.to_dict()
# create an instance of StudioRuleFinding from a dict
studio_rule_finding_from_dict = StudioRuleFinding.from_dict(studio_rule_finding_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


