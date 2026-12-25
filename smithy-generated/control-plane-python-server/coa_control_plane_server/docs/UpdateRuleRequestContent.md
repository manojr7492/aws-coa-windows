# UpdateRuleRequestContent


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**name** | **str** | New name (unchanged if omitted). | [optional] 
**status** | [**RuleStatus**](RuleStatus.md) |  | [optional] 
**class_uri** | **str** | New target class URI (unchanged if omitted). | [optional] 
**var_property** | **str** | New target property (unchanged if omitted). | [optional] 
**description** | **str** | New description (unchanged if omitted). | [optional] 
**spec** | **object** | Per-kind spec fields, merged over the stored spec: a key sent here replaces that key, and a key left out keeps its stored value (unchanged if omitted). | [optional] 
**turtle** | **str** | New raw SHACL Turtle (unchanged if omitted). | [optional] 
**expected_updated_at** | **str** | The &#x60;updatedAt&#x60; of the Rule as the caller loaded it. When given and the stored Rule has changed since, the update is refused with a ConflictError (409) and nothing is saved; reload the Rule and apply the edit again. When omitted the update applies to the stored Rule. | [optional] 

## Example

```python
from coa_control_plane_server.models.update_rule_request_content import UpdateRuleRequestContent

# TODO update the JSON string below
json = "{}"
# create an instance of UpdateRuleRequestContent from a JSON string
update_rule_request_content_instance = UpdateRuleRequestContent.from_json(json)
# print the JSON string representation of the object
print(UpdateRuleRequestContent.to_json())

# convert the object into a dict
update_rule_request_content_dict = update_rule_request_content_instance.to_dict()
# create an instance of UpdateRuleRequestContent from a dict
update_rule_request_content_from_dict = UpdateRuleRequestContent.from_dict(update_rule_request_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


