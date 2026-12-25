# PublishRulesResponseContent


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**constraints_published** | **float** | Count of value Rules published (into constraints_shacl.ttl). | 
**rules_published** | **float** | Count of cross-field Rules published (into rules_shacl.ttl). | 
**warnings** | **List[str]** | Non-fatal warnings raised during compile/publish. | [optional] 

## Example

```python
from coa_control_plane_server.models.publish_rules_response_content import PublishRulesResponseContent

# TODO update the JSON string below
json = "{}"
# create an instance of PublishRulesResponseContent from a JSON string
publish_rules_response_content_instance = PublishRulesResponseContent.from_json(json)
# print the JSON string representation of the object
print(PublishRulesResponseContent.to_json())

# convert the object into a dict
publish_rules_response_content_dict = publish_rules_response_content_instance.to_dict()
# create an instance of PublishRulesResponseContent from a dict
publish_rules_response_content_from_dict = PublishRulesResponseContent.from_dict(publish_rules_response_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


