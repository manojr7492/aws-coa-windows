# ListRulesResponseContent


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**rules** | [**List[Rule]**](Rule.md) | The Rules in this namespace (filtered if kind/status supplied). | 
**next_token** | **str** | Pagination token for the next page, absent on the last page. | [optional] 
**published_outside_rules** | **bool** | First page only: the namespace&#39;s published rule files hold rules that were not published from this store (for example, by a proposal accept). They are applied until the next PublishRules replaces them. | [optional] 
**ontology_removed** | **bool** | First page only: the published rule files were emptied because the namespace&#39;s last ontology was deleted. | [optional] 

## Example

```python
from coa_control_plane_server.models.list_rules_response_content import ListRulesResponseContent

# TODO update the JSON string below
json = "{}"
# create an instance of ListRulesResponseContent from a JSON string
list_rules_response_content_instance = ListRulesResponseContent.from_json(json)
# print the JSON string representation of the object
print(ListRulesResponseContent.to_json())

# convert the object into a dict
list_rules_response_content_dict = list_rules_response_content_instance.to_dict()
# create an instance of ListRulesResponseContent from a dict
list_rules_response_content_from_dict = ListRulesResponseContent.from_dict(list_rules_response_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


