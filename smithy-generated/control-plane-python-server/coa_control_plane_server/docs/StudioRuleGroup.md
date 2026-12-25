# StudioRuleGroup

Rules of one kind.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**count** | **float** | Every rule of the kind, counted. | 
**rules** | [**List[StudioRuleFinding]**](StudioRuleFinding.md) | The first 100 of them. | 

## Example

```python
from coa_control_plane_server.models.studio_rule_group import StudioRuleGroup

# TODO update the JSON string below
json = "{}"
# create an instance of StudioRuleGroup from a JSON string
studio_rule_group_instance = StudioRuleGroup.from_json(json)
# print the JSON string representation of the object
print(StudioRuleGroup.to_json())

# convert the object into a dict
studio_rule_group_dict = studio_rule_group_instance.to_dict()
# create an instance of StudioRuleGroup from a dict
studio_rule_group_from_dict = StudioRuleGroup.from_dict(studio_rule_group_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


