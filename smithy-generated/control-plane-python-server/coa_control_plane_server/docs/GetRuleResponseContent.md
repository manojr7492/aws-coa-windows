# GetRuleResponseContent


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**rule** | [**Rule**](Rule.md) |  | 

## Example

```python
from coa_control_plane_server.models.get_rule_response_content import GetRuleResponseContent

# TODO update the JSON string below
json = "{}"
# create an instance of GetRuleResponseContent from a JSON string
get_rule_response_content_instance = GetRuleResponseContent.from_json(json)
# print the JSON string representation of the object
print(GetRuleResponseContent.to_json())

# convert the object into a dict
get_rule_response_content_dict = get_rule_response_content_instance.to_dict()
# create an instance of GetRuleResponseContent from a dict
get_rule_response_content_from_dict = GetRuleResponseContent.from_dict(get_rule_response_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


