# UpdateRuleResponseContent


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**rule** | [**Rule**](Rule.md) |  | 
**warnings** | **List[str]** | Non-fatal validation warnings raised during the update. | [optional] 

## Example

```python
from coa_control_plane_server.models.update_rule_response_content import UpdateRuleResponseContent

# TODO update the JSON string below
json = "{}"
# create an instance of UpdateRuleResponseContent from a JSON string
update_rule_response_content_instance = UpdateRuleResponseContent.from_json(json)
# print the JSON string representation of the object
print(UpdateRuleResponseContent.to_json())

# convert the object into a dict
update_rule_response_content_dict = update_rule_response_content_instance.to_dict()
# create an instance of UpdateRuleResponseContent from a dict
update_rule_response_content_from_dict = UpdateRuleResponseContent.from_dict(update_rule_response_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


