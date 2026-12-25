# CreateRuleResponseContent


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**rule** | [**Rule**](Rule.md) |  | 
**warnings** | **List[str]** | Non-fatal validation warnings raised during creation. | [optional] 

## Example

```python
from coa_control_plane_server.models.create_rule_response_content import CreateRuleResponseContent

# TODO update the JSON string below
json = "{}"
# create an instance of CreateRuleResponseContent from a JSON string
create_rule_response_content_instance = CreateRuleResponseContent.from_json(json)
# print the JSON string representation of the object
print(CreateRuleResponseContent.to_json())

# convert the object into a dict
create_rule_response_content_dict = create_rule_response_content_instance.to_dict()
# create an instance of CreateRuleResponseContent from a dict
create_rule_response_content_from_dict = CreateRuleResponseContent.from_dict(create_rule_response_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


